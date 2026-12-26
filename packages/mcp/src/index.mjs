#!/usr/bin/env node
// The Keyline Icons MCP server.
//
// Speaks JSON-RPC 2.0 over stdio, by hand, with no SDK. The protocol surface a
// tools-only server needs is four methods, and the official SDK would be the
// single dependency in a repo that otherwise has none. Adding one to save
// eighty lines is a bad trade when the eighty lines are this stable.
//
//   npx @keyline-icons/mcp
//
// **stdout is the wire.** Anything printed there that is not a JSON-RPC
// message corrupts the stream and the client disconnects with a parse error
// that names nothing useful. Every diagnostic in this file goes to stderr, and
// that is not a style preference: a stray console.log here is the single most
// common way an MCP server appears to "not work".

import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const HERE = fileURLToPath(new URL(".", import.meta.url))
const data = JSON.parse(
  await readFile(new URL("../icons.json", import.meta.url), "utf8")
)
// `corners` defaults for a bundle generated before the axis existed.
const { icons, styles, corners = ["regular"], keywords = {} } = data
const NAMES = Object.keys(icons)

/**
 * A renamed icon's old name, followed to the drawing it names now.
 *
 * Renames from 1.0.0 on, as `lib/icon-renames.json` explains: an agent reading
 * code that still imports `Rocket2` gets the drawing it expects, and the usage
 * it is handed spells the new name, since that is what new code should import.
 */
const renames = data.renames ?? {}
const current = (name) => (!icons[name] && renames[name]) || name

const VERSION = "4.1.0"
/** Fallback only. The client's requested version is echoed when it sends one. */
const PROTOCOL = "2024-11-05"

const log = (...a) => process.stderr.write(a.join(" ") + "\n")

/* ------------------------------------------------------------------ icons */

/**
 * The full SVG for one name, style and corner treatment.
 *
 * `icons/<style>/` for the rounded half, `icons/sharp/<style>/` for the sharp
 * one, which the bundle nests under `sharp` for the same reason: everything
 * that already reads `icons[name][style]` means the rounded drawing.
 */
function svgFor(name, style, corners = "regular") {
  const art =
    corners === "sharp" ? icons[name]?.sharp?.[style] : icons[name]?.[style]
  if (!art) return null
  const attrs = Object.entries(art.root)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join("")
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" ` +
    `viewBox="0 0 24 24"${attrs}>${art.body}</svg>`
  )
}

const pascal = (name) =>
  name
    .split("-")
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("")

/**
 * The query split into the words that must each land somewhere in a name.
 *
 * A query carrying a camelCase boundary is a component identifier someone
 * pasted out of their code rather than a phrase they typed, `CheckCircle2` or
 * `RefreshCw`, so it is split on those boundaries, and a leftover bare number
 * is dropped, because another set's trailing `2` disambiguates inside that
 * set and means nothing here.
 *
 * Two shapes count as an identifier: a camelCase boundary, and a single
 * capitalised word ending in digits. `Share2` is the second and has no boundary
 * anywhere, so the camelCase rule alone left it as one word and found nothing
 * while `share` sat in the set. `CheckCircle2` only ever worked because `kC`
 * happens to trip the first rule.
 *
 * Only identifiers are treated that way. `clock-3` and `dice-5` are real names
 * in this set, so a lowercase query keeps its digits and can still reach them.
 *
 * `Globe02Icon` is the third shape: a set that suffixes every export with
 * `Icon`, digits before it. It has no case boundary, `e0` then `2I`, so the
 * two rules above never saw it as an identifier, and `FileCodeIcon`, which
 * does have one, split into `file code icon` and missed on the last word. The
 * suffix and its digits come off before the split.
 *
 * Then the words that say what is wanted rather than which drawing: `icon`,
 * `svg`, `shadcn`. Every word has to land, and none of these is in any
 * drawing's vocabulary, so `headset icon`, `lightbulb-on.svg` and `shadcn down
 * chevron` found nothing while `headset`, `lightbulb-on` and `down chevron`
 * each led with the right drawing (the site's empty searches, August to
 * November 2026). A query made of nothing else keeps them, so it still says
 * nothing matches rather than matching everything.
 */
function wordsOf(query) {
  const identifier =
    /[a-z][A-Z]/.test(query) ||
    /^[A-Z][A-Za-z]*\d+$/.test(query) ||
    /^[A-Z][A-Za-z]*\d*Icon$/.test(query)
  const split = identifier
    ? query
        .replace(/\d*Icon$/, "")
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    : query
  const words = split
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !(identifier && /^\d+$/.test(w)))
  const meant = words.filter((w) => !/^(icons?|svg|shadcn)$/.test(w))
  return meant.length ? meant : words
}

/**
 * Rank matches so the obvious answer is first.
 *
 * An agent asking for "arrow" wants `arrow-down` before
 * `square-arrow-down-dashed`, and asking for "check" wants `check` itself
 * rather than the twelve compounds that contain it. Exact beats prefix beats
 * word-boundary, and shorter breaks ties, because the shorter name is the more
 * general glyph in this set's naming scheme.
 *
 * The query is also matched word by word, which is what lets a name borrowed
 * from another set land. Compounds here read base-first, so an agent carrying
 * `CheckCircle2` from that set asks for "check-circle", and matching the whole
 * string against the name finds nothing, because the icon is `circle-check`.
 * The honest answer there is that the words arrived in the other order, not that
 * the set lacks the glyph, and the difference is not academic: a migration
 * shipped a plain `check` because `circle-check` looked absent, in a set that
 * has it in all three styles. The site's search has always split the query
 * this way. This is the agent-facing copy catching up.
 *
 * Scattered matches rank below every contiguous one, so a direct query comes
 * back ordered exactly as it did before.
 */
/**
 * Text as the plain words in it, lower case with one space between.
 *
 * Both sides of a search go through this. The descriptions did not, and 64 of
 * the words in them could be typed and never answer here: `OTP` for its
 * capitals, `3:00` and `three o'clock` for the marks a query is split on.
 *
 * This and the four below are the same code as lib/icon-search.ts, which
 * carries the reasoning, compared by pipeline/check-search.mjs.
 */
const plain = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()

/** A name with only its letters and digits left: `grid2x2` for `grid-2x2`. */
const squash = (s) => plain(s).replaceAll(" ", "")

/** What was typed, ready to hold against a squashed name. */
const typedAs = (query) =>
  squash(query.trim().replace(/([a-z0-9])Icon$/, "$1"))

/**
 * The words a name can be found by: the name itself, plus whatever is written
 * about it.
 *
 * Keywords are keyed by base name, because one component set in Figma covers
 * all three containers, so `square-arrow-down` reads `arrow-down`'s words. The
 * prefix only counts when that base exists: `circle-half` is a shape in its own
 * right and there is no `half` for it to contain.
 *
 * Searched as one string rather than as a separate tier, which is what lets a
 * query take a word from each: "help circle" finds `circle-question` because
 * `circle` is in the name and `help` is in the words. Matching the whole query
 * against one keyword, which is what this used to do, could never do that.
 */
function keywordsFor(name) {
  // Its own words first: `square-password` and six more are drawings in their
  // own right, and reading `password`'s words for it lost "otp" and "passcode".
  if (keywords[name]) return keywords[name]
  const m = /^(square|circle)-(.+)$/.exec(name)
  return (m && icons[m[2]] && keywords[m[2]]) || []
}

const haystackFor = (name) => plain([name, ...keywordsFor(name)].join(" "))

/**
 * A word reduced to its singular, so a plural finds the family.
 *
 * Every name in the set is singular: `arrow-down`, `file`, `bar-chart`. Every
 * heading on the site's category rail is plural. So "Arrows" sat on the screen
 * while typing `arrows` returned one drawing out of 585, `git-compare-arrows`,
 * the only name carrying the letter. `charts`, `stars` and `bells` returned
 * nothing at all. The plural is what someone reads off our own sidebar and
 * what every other set answers, and here it was the one word that could not
 * work.
 *
 * Applied to both sides, the query word and each word of the haystack, which
 * also carries the other direction: `chevron` reaches `chevrons-left`, which
 * whole words alone could not.
 *
 * Deliberately blunt: no dictionary, no suffix ladder, one `s`. The guards are
 * the whole design, and they are read off this vocabulary rather than guessed.
 * Every `-ss`, `-us` and `-is` word in it is already a word: `progress`,
 * `compass`, `plus`, `minus`, `status`, `axis`. Past those, `lens`, `atlas`
 * and `sideways` are the only three that end in `s` without being a plural.
 * `lens` is the one that mattered. Cut to `len` it lands inside `calendar` and
 * `silence`, and the word someone types for the camera came back with
 * seventeen drawings that are not it.
 *
 * `arrows` is in the list for the opposite reason. The rule would not damage
 * it, it would erase it: the plural asks for the drawings carrying more than
 * one arrowhead, `fullscreen`, `chevrons-up-down`, `refresh-cw`, and folding it
 * into `arrow` answers with the ninety-nine single arrows instead. The word is
 * a keyword on those drawings, in lib/icon-aliases.json, and this is what keeps
 * the two questions apart.
 *
 * Same rule as the site, the CLI and the Figma plugin, checked by
 * pipeline/check-search.mjs.
 */
const singular = (w) =>
  w.length < 4 ||
  !w.endsWith("s") ||
  /(ss|us|is|arrows|lens|atlas|sideways)$/.test(w)
    ? w
    : w.endsWith("ies")
      ? `${w.slice(0, -3)}y`
      : /(ch|sh|x|z)es$/.test(w)
        ? w.slice(0, -2)
        : w.slice(0, -1)

/** Every word in `hay` singular, delimiters kept so `wholeWord` still works. */
const stemmed = (hay) => hay.replace(/[a-z0-9]+/g, singular)

/**
 * What another set calls a drawing here: `message-square` for `message`,
 * `arrow-big-up` for `arrow-up`, `loader-2` for `loader`.
 *
 * Matched against the whole query and never split into words, which is the
 * entire reason it is a map of its own rather than more keywords. Folded into
 * the vocabulary instead, `message-square` puts "square" in the message icon's
 * words, and a search for `square` answers with every message in the set —
 * measured on the site's own grid, where the first row of a `square` search
 * came back holding no squares at all.
 */
const foreign = {
  // Under its letters alone as well, for a name pasted out of code.
  ...Object.fromEntries(
    Object.entries(data.names ?? {})
      .filter(([name]) => squash(name))
      .map(([name, icon]) => [squash(name), icon])
  ),
  ...data.names,
}

/**
 * Whether `hay` carries `needle` as a whole word, hyphen or space delimited.
 *
 * The rule here used to be a plain substring, and a substring lands inside
 * words that have nothing to do with the query: `box` matched `inbox`, `ad`
 * matched `upload`, `car` matched `caret-up`, `monitor` matched `activity`
 * through its words. Run another set's 1775 names through this and 140 came back
 * holding an icon that shares no word with what was asked for. That reads as a
 * hit, which is worse than an empty result twice over: it hides the gap from
 * anyone counting, and it hands the caller a drawing they did not ask for.
 *
 * The site keeps the looser rule on purpose. It answers every keystroke, and
 * someone typing `arro` has not finished the word yet. Nothing types here. An
 * agent sends a whole name, and the honest answer to a name this set does not
 * have is nothing at all.
 */
const wholeWord = (hay, needle) => {
  for (let i = hay.indexOf(needle); i !== -1; i = hay.indexOf(needle, i + 1)) {
    const before = hay[i - 1] ?? "-"
    const after = hay[i + needle.length] ?? "-"
    if ((before === "-" || before === " ") && (after === "-" || after === " "))
      return true
  }
  return false
}

/** Whether one haystack answers every word of a query, whole words only. */
const answers = (hay, words) =>
  words.every(
    (w) => wholeWord(hay, w) || wholeWord(stemmed(hay), singular(w))
  )

/** How near the front of a search's answers a drawing goes, lowest first. */
const rankOf = (
  name,
  said,
  kin,
  words,
  typed,
  named
) => {
  const own = name.split("-")
  const text = ` ${own.join(" ")} `
  const stem = stemmed(text)
  const every = words.every(
    (w) => text.includes(` ${w} `) || stem.includes(` ${singular(w)} `)
  )
  if (own.join("") === typed) return 0
  if (name === named) return 1
  if (every && own.length === words.length) return 2

  const q = words.join(" ")
  const whole = said.indexOf(q)
  const plural = said.findIndex((s) => stemmed(s) === stemmed(q))
  const at = whole !== -1 ? whole : plural === -1 ? -1 : plural + 10
  const near = (at + 6 - Math.log2(1 + kin)) / 100
  const long = own.length / 100
  const simple = own.length === 1 && at !== -1

  if (simple && at === 0) return 3 + near
  if (text.startsWith(` ${q} `)) return 4 + long
  if (simple) return 5 + near
  if (text.includes(` ${q} `)) return 6 + long
  if (every) return 7 + long
  if (name.startsWith(words.join("-"))) return 8 + long
  if (at !== -1) return 9 + long + near / 100
  if (name.includes(words.join("-"))) return 10 + long
  return 11 + long
}

/** How many drawings are built on each name: `user` has 26, `boy` none. */
const kinOf = (names) => {
  const kin = new Map()
  for (const name of names)
    for (let i = name.indexOf("-"); i !== -1; i = name.indexOf("-", i + 1))
      kin.set(name.slice(0, i), (kin.get(name.slice(0, i)) ?? 0) + 1)
  return kin
}

const KIN = kinOf(NAMES)

/** Every drawing that answers a query, the best one first. */
function search(query, style) {
  const words = wordsOf(query)
  const typed = typedAs(query)
  const named =
    foreign[query.toLowerCase().trim()] ??
    foreign[typed] ??
    foreign[words.join("-")]

  return NAMES.filter(
    (name) =>
      (!style || icons[name][style]) &&
      (name === named ||
        squash(name) === typed ||
        (words.length > 0 && answers(haystackFor(name), words)))
  )
    .map((name) => ({
      name,
      rank: rankOf(
        name,
        keywordsFor(name).map(plain),
        KIN.get(name) ?? 0,
        words,
        typed,
        named
      ),
    }))
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.name.length - b.name.length ||
        a.name.localeCompare(b.name)
    )
    .map((hit) => hit.name)
}

/* ------------------------------------------------------------------ tools */

const STYLE_ENUM = { type: "string", enum: styles }

/**
 * Rounded or squared corners, offered wherever a style is.
 *
 * Every drawing exists in both, so this never changes which icons come back,
 * only how they are drawn. Optional everywhere and defaulting to `regular`, so
 * an agent that has never heard of the axis asks the question it always asked
 * and gets the answer it always got.
 */
const CORNERS_ENUM = {
  type: "string",
  enum: corners,
  description:
    "Corner treatment. `regular` is the rounded drawing and the default; " +
    "`sharp` is the same icon with squared corners and butt caps.",
}

const TOOLS = [
  {
    name: "search_icons",
    description:
      "Find icons by name or by what they are for. Returns matching names, the " +
      "best one first. Names are kebab-case and compounds read base-first, so a " +
      "mail icon with a tick is `mail-check`, not `check-mail`. Search the base " +
      "word to find a family. Word order does not matter and a component name " +
      "from another set is accepted as written, so `CheckCircle2` finds " +
      "`circle-check`. Trust an empty result: it means the set has no such icon.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "A name or the word for it, e.g. `arrow-up`, `mail` or `close`. " +
            "Whole words, in English.",
        },
        style: {
          ...STYLE_ENUM,
          description: "Only return icons that have this style.",
        },
        limit: {
          type: "integer",
          description: "Max results. Default 25.",
          minimum: 1,
          maximum: 200,
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_icon",
    description:
      "The full SVG source for one icon, ready to paste. Colour comes from " +
      "`currentColor`, so it inherits whatever text colour is in scope.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Exact icon name, e.g. `circle-arrow-down`.",
        },
        style: {
          ...STYLE_ENUM,
          description: "Defaults to `stroke`. Every icon has all four.",
        },
        corners: CORNERS_ENUM,
      },
      required: ["name"],
    },
  },
  {
    name: "get_react_usage",
    description:
      "The import line and JSX for one icon from `@keyline-icons/react`. Each " +
      "style is its own entry point, so an app bundles only the styles it uses, " +
      "and sharp is one segment further along: `@keyline-icons/react/sharp` " +
      "and `/sharp/duotone`. The export is called the same thing either way.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Exact icon name, e.g. `circle-arrow-down`.",
        },
        style: { ...STYLE_ENUM, description: "Defaults to `stroke`." },
        corners: CORNERS_ENUM,
      },
      required: ["name"],
    },
  },
  {
    name: "describe_set",
    description:
      "What this set is: how many icons, which styles, and what each style does " +
      "with a drawing. Call this first when deciding whether the set covers what " +
      "you need.",
    inputSchema: { type: "object", properties: {} },
  },
]

const text = (s) => ({ content: [{ type: "text", text: s }] })
const fail = (s) => ({ content: [{ type: "text", text: s }], isError: true })

/**
 * The longest query worth answering.
 *
 * `nearest` below walks every name and costs O(query x name) per name, so its
 * price is set by whatever the caller sent. That is fine for a query someone
 * typed and is not fine as the only limit: a 200KB query takes ten seconds, and
 * because this server is one process reading one stream, every other request
 * queued behind it waits the whole time. A client that times out at thirty
 * seconds loses the connection over a single malformed call.
 *
 * 200 rather than something tighter because the point is to bound the work, not
 * to police the query: the longest name in the set is under 40 characters, so
 * anything past this is an accident or an attack either way.
 */
const MAX_QUERY = 200

/** Levenshtein, iterative with one row. */
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
    }
    prev = cur
  }
  return prev[b.length]
}

/**
 * A name close to what was asked for, so a typo is recoverable in one turn.
 *
 * Substring matching alone is not enough here, and the failing case is the
 * common one: `chekc` shares no substring with `check`, so a search-based
 * suggestion returns nothing and the agent is told only that it was wrong.
 * Edit distance catches transpositions, which is what typos mostly are.
 */
function nearest(name) {
  // Guarded here as well as at the `search_icons` boundary, because `get_icon`
  // and `get_react_usage` reach this with a `name` that has had no length check
  // of its own, and this is the expensive half of all three tools.
  if (name.length > MAX_QUERY) return ""

  const q = name.toLowerCase()
  const sub = search(name).slice(0, 5)
  if (sub.length) return ` Did you mean: ${sub.join(", ")}?`

  // The query may be a misspelled *family* rather than an icon. `arow` is one
  // edit from `arrow`, but there is no bare `arrow` in the set, and by whole
  // names `atom`, `crop` and `crown` are nearer than `arrow-up` is. So the
  // first word of a name counts as well, half an edit behind a whole one, and
  // both are ranked together: asked one after the other, the wrong three won.
  const head = q.split("-")[0]
  const near = NAMES.map((n) => ({
    n,
    d: Math.min(distance(q, n), distance(head, n.split("-")[0]) + 0.5),
  }))
    .filter(({ d }) => d <= 2)
    .sort((a, b) => a.d - b.d || a.n.length - b.n.length)
    .slice(0, 5)
    .map((h) => h.n)
  return near.length ? ` Did you mean: ${near.join(", ")}?` : ""
}

/**
 * `args ?? {}` rather than a default parameter, which only fires on `undefined`.
 *
 * A client is entitled to send `"arguments": null` for a call that takes none,
 * and several do. A default parameter lets that through untouched, so the first
 * destructuring below threw and the client got a JavaScript TypeError wearing an
 * `-32603 Internal error`, which reads as a broken server rather than as an
 * empty argument list.
 */
function callTool(name, args) {
  args = args ?? {}
  switch (name) {
    case "describe_set":
      return text(
        [
          `Keyline Icons: ${data.count} icons on a 24x24 grid, MIT licensed.`,
          ``,
          ...styles.map(
            (s) => `  ${s}: ${NAMES.filter((n) => icons[n][s]).length} icons`
          ),
          ``,
          `Every icon has all four styles, rounded and sharp, so asking for a style`,
          `never misses. What a filled style can fill is the drawing's own enclosed`,
          `area or its square or circle container. A drawing made of open lines, like`,
          `bar-chart, has neither: its fill is the same as its stroke, and its two-tone`,
          `and duotone grey a part of the lines instead.`,
          ``,
          `Names are kebab-case. Compounds read base-first: mail-check, not check-mail.`,
          `Container variants are prefixed: square-arrow-down, circle-arrow-down.`,
        ].join("\n")
      )

    case "search_icons": {
      const { query, style } = args
      // A limit that is not a number cut the list to nothing and answered
      // "no icon matches" about words that do.
      const asked = Number.parseInt(args.limit ?? 25, 10)
      const limit = Math.min(Math.max(Number.isNaN(asked) ? 25 : asked, 1), 200)
      if (typeof query !== "string" || !query.trim())
        return fail("`query` is required.")
      if (query.length > MAX_QUERY)
        return fail(
          `\`query\` is ${query.length} characters. The longest name in the set ` +
            `is under 40, so anything over ${MAX_QUERY} is refused.`
        )
      if (style && !styles.includes(style))
        return fail(`Unknown style \`${style}\`. One of: ${styles.join(", ")}.`)
      const all = search(query, style)
      const hits = all.slice(0, limit)
      // A bare "no match" is the one answer an agent cannot act on: it reads as
      // "this set has no such icon" when it usually means the word was spelled
      // or ordered differently here. `nearest` is what `get_icon` already says
      // in the same situation, and it costs a walk of the names only on a miss.
      if (!hits.length)
        return text(
          `No icon matches "${query}"${style ? ` in ${style}` : ""}.${nearest(query)}`
        )
      // The count is of what matched, not of what fits under `limit`: "25
      // matches" for `arrow` told an agent it had seen all 231 of them.
      const more = all.length > hits.length
      return text(
        `${all.length} match${all.length === 1 ? "" : "es"} for "${query}"${style ? ` in ${style}` : ""}` +
          `${more ? `, the best ${hits.length} first. Raise \`limit\` for more` : ""}:\n\n` +
          hits.map((name) => `  ${name}  [${styles.filter((s) => icons[name][s]).join(", ")}]`).join("\n")
      )
    }

    case "get_icon": {
      const { name: asked, style = "stroke", corners: k = "regular" } = args
      if (typeof asked !== "string") return fail("`name` is required.")
      const icon = current(asked)
      if (!styles.includes(style))
        return fail(`Unknown style \`${style}\`. One of: ${styles.join(", ")}.`)
      if (!corners.includes(k))
        return fail(`Unknown corner treatment \`${k}\`. One of: ${corners.join(", ")}.`)
      if (!icons[icon])
        return fail(`No icon named \`${icon}\`.${nearest(icon)}`)
      const svg = svgFor(icon, style, k)
      if (!svg) {
        // `Object.keys` would offer `sharp` here as though it were a style.
        const has = styles.filter((t) => svgFor(icon, t, k))
        return fail(
          `\`${icon}\` has no ${style} style. It has: ${has.join(", ")}.`
        )
      }
      return text(svg)
    }

    case "get_react_usage": {
      const { name: asked, style = "stroke", corners: k = "regular" } = args
      if (typeof asked !== "string") return fail("`name` is required.")
      const icon = current(asked)
      if (!styles.includes(style))
        return fail(`Unknown style \`${style}\`. One of: ${styles.join(", ")}.`)
      if (!corners.includes(k))
        return fail(`Unknown corner treatment \`${k}\`. One of: ${corners.join(", ")}.`)
      if (!svgFor(icon, style, k)) {
        return fail(
          `\`${icon}\` has no ${style} style.` +
            (icons[icon]
              ? ` It has: ${styles.filter((t) => svgFor(icon, t, k)).join(", ")}.`
              : nearest(icon))
        )
      }
      // A treatment is a path segment rather than a suffix on the export name,
      // so the component is called the same thing at whichever entry point.
      const base =
        k === "sharp" ? "@keyline-icons/react/sharp" : "@keyline-icons/react"
      const entry = style === "stroke" ? base : `${base}/${style}`
      const C = pascal(icon)
      const moved =
        icon === asked
          ? ""
          : `\`${asked}\` is \`${icon}\` now. ${pascal(asked)} still imports until ` +
            `the next major, but new code should use ${C}.\n\n`
      return text(
        moved +
          `import { ${C} } from "${entry}"\n\n<${C} className="size-4" />\n\n` +
          `Inside a shadcn/ui Button or Sidebar, drop the className: those primitives ` +
          `size nested SVGs themselves.`
      )
    }

    default:
      return fail(`Unknown tool \`${name}\`.`)
  }
}

/* ----------------------------------------------------------------- server */

const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\n")
const reply = (id, result) => send({ jsonrpc: "2.0", id, result })
const error = (id, code, message) =>
  send({ jsonrpc: "2.0", id, error: { code, message } })

function handle(msg) {
  /*
    A line that parsed but is not a request object.

    `null` is the one that mattered: destructuring it throws, and the catch
    around this call then read `msg.id` off the same `null` and threw again,
    outside any try, which killed the process. A stray `null` on the stream took
    the whole server down and the client saw it disappear rather than answer.

    `[]` and a bare string never crashed, because destructuring those works, but
    they fell through to the notification branch and were silently ignored.
    -32600 is what the spec asks for and covers all three.
  */
  if (typeof msg !== "object" || msg === null || Array.isArray(msg)) {
    return error(null, -32600, "Invalid Request")
  }

  const { id, method, params } = msg

  // A notification has no id and must never be answered. Replying to one is a
  // protocol violation that some clients treat as fatal.
  const isNotification = id === undefined || id === null

  switch (method) {
    case "initialize":
      return reply(id, {
        // Echo the client's version rather than insisting on ours. This server
        // uses no version-specific features, so refusing a newer client would
        // be a refusal on principle alone.
        protocolVersion: params?.protocolVersion ?? PROTOCOL,
        capabilities: { tools: {} },
        serverInfo: { name: "keyline-icons", version: VERSION },
      })

    case "notifications/initialized":
    case "notifications/cancelled":
      return

    case "ping":
      return reply(id, {})

    case "tools/list":
      return reply(id, { tools: TOOLS })

    case "tools/call": {
      const out = callTool(params?.name, params?.arguments)
      return reply(id, out)
    }

    default:
      if (isNotification) return
      return error(id, -32601, `Method not found: ${method}`)
  }
}

let buffer = ""
process.stdin.setEncoding("utf8")
process.stdin.on("data", (chunk) => {
  buffer += chunk
  // Messages are newline-delimited, and a chunk boundary can land mid-message,
  // so the tail is kept until its newline arrives.
  let nl
  while ((nl = buffer.indexOf("\n")) !== -1) {
    const line = buffer.slice(0, nl).trim()
    buffer = buffer.slice(nl + 1)
    if (!line) continue
    let msg
    try {
      msg = JSON.parse(line)
    } catch {
      error(null, -32700, "Parse error")
      continue
    }
    try {
      handle(msg)
    } catch (e) {
      log(`[keyline-icons] ${e?.stack ?? e}`)
      // `msg?.id`, because this is the handler for a message that already went
      // wrong and it must not be the second thing to throw. It was: a `null`
      // message threw in `handle`, landed here, and `msg.id` threw again with
      // nothing left to catch it.
      if (msg?.id !== undefined && msg?.id !== null) {
        error(msg.id, -32603, `Internal error: ${e?.message ?? e}`)
      }
    }
  }
})

process.stdin.on("end", () => process.exit(0))
log(`[keyline-icons] MCP server ready, ${data.count} icons, from ${HERE}`)
