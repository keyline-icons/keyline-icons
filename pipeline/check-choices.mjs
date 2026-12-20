#!/usr/bin/env node
/**
 * Verify the "which icon to use" advice still points at real drawings.
 *
 *   node pipeline/check-choices.mjs
 *
 * `lib/icon-choices.json` names icons twice over: the one to pick, and inside
 * the sentence, the one it gets mixed up with. Both are links and both are
 * drawn, so a rename breaks the page that gives the advice, and the break is a
 * crash in a build that has nothing to do with the rename. Caught here it says
 * which row and which name.
 *
 * What is checked:
 *
 * - **Shelf.** Every key is a category, and every picked icon is on it. An icon
 *   refiled onto another shelf leaves its advice behind on the old page.
 * - **Names.** Every name in backticks is an icon, and none is the pick itself.
 *   A row with no second name is a description, which `lib/icon-usage.json`
 *   already has.
 * - **Repeats.** No job and no pick twice on one page.
 * - **Panels.** `lib/icon-scenes.json` is the app panel on the same page. Its
 *   icons are on the shelf, none twice, and where a shelf has advice the two
 *   hold the same icons, since the table explains what the panel shows. Every
 *   shelf of more than five has a panel.
 * - **Voice and length.** A job has no full stop, a reason ends in one, neither
 *   has a spaced dash, and a reason stays short enough for a card.
 *
 * Whether a sentence describes the drawing correctly is not something this can
 * see. Draw the pair and look before writing one.
 */

import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

import { categories } from "./lib/taxonomy.mjs"

const ROOT = fileURLToPath(new URL("..", import.meta.url))
const c = (n, s) => `\x1b[${n}m${s}\x1b[0m`
/* Three lines or so in the table's middle column. */
const WHY_LIMIT = 120
/* A label and its value share one row of the panel, which is 300px wide on a
   phone. */
const ROW_LIMIT = 34

const read = (path) => readFile(join(ROOT, path), "utf8")
const CHOICES = JSON.parse(await read("lib/icon-choices.json")).choices
const SCENES = JSON.parse(await read("lib/icon-scenes.json")).scenes

/* In the order the site tries them: the first match wins. */
const shelves = await categories(ROOT)
const shelfOf = (base) => shelves.find((s) => s.match.test(base))?.label

const names = new Set(
  (await readdir(join(ROOT, "icons", "stroke")))
    .filter((file) => file.endsWith(".svg"))
    .map((file) => file.slice(0, -4))
)
const notContainers = new Set(
  JSON.parse(await read("lib/icon-not-containers.json")).names
)
/* `square-arrow-out-up-right` is its own drawing and `circle-check` is `check`
   in a circle: the same base rule lib/icons.ts uses. */
const baseOf = (name) => {
  if (notContainers.has(name)) return name
  const m = /^(square|circle)-(.+)$/.exec(name)
  return m && names.has(m[2]) ? m[2] : name
}

const problems = []
let rows = 0
for (const [label, choices] of Object.entries(CHOICES)) {
  const say = (choice, what) =>
    problems.push(`${label}: ${choice.job} (${choice.icon}) ${what}`)
  if (!shelves.some((s) => s.label === label)) {
    problems.push(`${label} is not a category`)
    continue
  }

  const seen = new Set()
  for (const choice of choices) {
    rows++
    const { job, icon, why } = choice
    const others = [...why.matchAll(/`([^`]+)`/g)].map((m) => m[1])

    if (!names.has(icon)) say(choice, "picks an icon that does not exist")
    else if (shelfOf(baseOf(icon)) !== label)
      say(choice, `is filed under ${shelfOf(baseOf(icon))}`)
    if (!others.length) say(choice, "names no second icon")
    for (const other of others) {
      if (!names.has(other)) say(choice, `names ${other}, which does not exist`)
      if (other === icon) say(choice, "compares the icon with itself")
    }
    if (new Set(others).size !== others.length)
      say(choice, "names one icon twice")

    for (const key of [job.toLowerCase(), icon]) {
      if (seen.has(key)) say(choice, `repeats "${key}"`)
      seen.add(key)
    }

    if (job.endsWith(".")) say(choice, "has a full stop after the job")
    if (!why.endsWith(".")) say(choice, "does not end in a full stop")
    if (/\s[-–—]\s/.test(job + why)) say(choice, "has a spaced dash")
    const length = why.replaceAll("`", "").length
    if (length > WHY_LIMIT) say(choice, `runs to ${length}/${WHY_LIMIT}`)
  }
}

let panels = 0
for (const [label, scene] of Object.entries(SCENES)) {
  const say = (row, what) =>
    problems.push(`${label} panel: ${row.label} (${row.icon}) ${what}`)
  if (!shelves.some((s) => s.label === label)) {
    problems.push(`${label} panel: not a category`)
    continue
  }
  panels++
  const seen = new Set()
  for (const row of scene.rows) {
    if (!names.has(row.icon)) say(row, "draws an icon that does not exist")
    else if (shelfOf(baseOf(row.icon)) !== label)
      say(row, `is filed under ${shelfOf(baseOf(row.icon))}`)
    for (const key of [`"${row.label.toLowerCase()}"`, row.icon]) {
      if (seen.has(key)) say(row, `repeats ${key}`)
      seen.add(key)
    }
    if (row.value !== undefined && row.on !== undefined)
      say(row, "has a value and a switch")
    const length = row.label.length + (row.value?.length ?? 0)
    if (length > ROW_LIMIT) say(row, `runs to ${length}/${ROW_LIMIT}`)
    if (/\s[-–—]\s/.test(row.label)) say(row, "has a spaced dash")
  }
  const picks = (CHOICES[label] ?? []).map((choice) => choice.icon)
  if (picks.length) {
    const drawn = scene.rows.map((row) => row.icon)
    const apart = [
      ...picks.filter((icon) => !drawn.includes(icon)),
      ...drawn.filter((icon) => !picks.includes(icon)),
    ]
    if (apart.length)
      problems.push(`${label}: panel and advice differ on ${apart.join(", ")}`)
  }
}
const sizes = new Map()
for (const name of names) {
  const label = shelfOf(baseOf(name))
  sizes.set(label, (sizes.get(label) ?? 0) + 1)
}
for (const [label, size] of sizes)
  if (size > 5 && label && label !== "New" && !SCENES[label])
    problems.push(`${label} has ${size} icons and no panel`)

if (problems.length) {
  for (const problem of problems)
    console.error(`  ${c(31, "ADVICE")}  ${problem}`)
  console.error(
    `\n${problems.length} problem(s) in lib/icon-choices.json or lib/icon-scenes.json.`
  )
  process.exit(1)
}

console.log(
  c(32, `${rows} icon choices all point at real drawings`) +
    c(
      90,
      `  (${Object.keys(CHOICES).length} of ${shelves.length} categories, ${panels} panels)`
    )
)
