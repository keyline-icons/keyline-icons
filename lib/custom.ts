/**
 * The custom icons offer at `/custom`: what it costs, what it delivers, and the
 * address its one button writes to.
 *
 * A paid service on top of the set, and nothing more than that. The library,
 * its packages and its licence do not change because of it, and nothing here
 * is imported by anything that builds them. The FAQ says so in as many words,
 * because "free icons, now with a price on the page" is the first suspicion a
 * reader of the set will arrive with.
 *
 * Imports nothing at runtime, like `lib/site-chrome.ts`, because the button
 * that reads it is a client component and anything it imports goes into the
 * bundle.
 */

import type { FaqEntry } from "@/lib/faq"

/**
 * Where the button writes, and the address the closing card prints.
 *
 * The project's own address rather than a personal one (Zafar's pick, 26 Oct
 * 2026). Cloudflare Email Routing forwards it to the maker's inbox, the same
 * service overflow.design uses; the domain's DNS moved from Vercel to
 * Cloudflare for it, because routing only works on a zone Cloudflare serves.
 * DMARC is `p=reject`: nothing sends as keylineicons.com, so anything that
 * claims to is refused.
 */
export const CUSTOM_EMAIL = "hello@keylineicons.com"

/**
 * The message the button opens, prefilled.
 *
 * One line, so sending it is one click and a sentence. It was four blanks to
 * fill (product link, icons, which offer, when) for the first thirty days, and
 * those thirty days brought about 360 readers to the page and no message at
 * all: a form in an email is still a form. Everything the four lines asked
 * for is a reply's first question instead, asked of someone who has already
 * written.
 */
const SUBJECT = "Custom icons"
const BODY = ["The icon we need, and a link to our product:", ""].join("\n")

export const CUSTOM_MAILTO =
  `mailto:${CUSTOM_EMAIL}` +
  `?subject=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`

/**
 * The two fixed offers, in the order a buyer meets them.
 *
 * The first is one icon for $49, the set's own rate ($1,500 over 30 is $50),
 * so starting small costs nothing extra and the whole of it counts toward the
 * set. It replaced a five-icon style test at $150 after the first thirty days
 * (26 Oct to 25 Nov 2026) drew no inquiries from roughly 360 readers: when
 * people look and nobody writes, the first ask is too big, not too hidden.
 * The $1,500 set stays as it was, as the step after.
 */
export const CUSTOM_OFFERS = [
  {
    id: "icon",
    name: "Single icon",
    price: "$49",
    summary: "1 icon in 1 day",
    description:
      "One icon from your product, drawn on the grid, so you judge the fit on a real drawing before committing to a set.",
    includes: [
      "1 icon from your product",
      "Back within 1 day",
      "SVG and a Figma file",
      // A checklist row like Overflow's, not a bold line of its own: as a
      // line it pushed this card's list below the set card's. The hyphen is
      // non-breaking, so a narrow card never ends a line on "30-".
      "Credited toward the 30\u2011icon set if you go ahead",
    ],
  },
  {
    id: "set",
    name: "Icon set",
    price: "$1,500",
    summary: "30 icons in 2–3 days",
    description:
      "The icons your product needs, drawn as one system and delivered in two or three days.",
    includes: [
      "30 icons, sizes and states included",
      "Delivered in 2–3 days",
      "SVG, a Figma file and a React package",
    ],
  },
] as const

/**
 * The glyphs on the page, by section, in the order each section draws them.
 *
 * Here rather than in the page because `pipeline/check-demos.mjs` scans `lib/`
 * for `*_ICON_NAMES` and nothing else, so a rename that misses one of these
 * fails the build instead of leaving a hole in the page.
 */
export const CUSTOM_DELIVERY_ICON_NAMES = [
  "grid-3x3",
  "layers",
  "package",
] as const

export const CUSTOM_STEP_ICON_NAMES = ["send", "pen", "package-check"] as const

export const CUSTOM_CLOSE_ICON_NAMES = ["mail"] as const

/**
 * The row under the hero: one drawing at the sizes it ships at, then the
 * states an interface asks of it. Real files from the set, so the page shows
 * the standard before the cards below describe it.
 *
 * `bell` because its family has every state the row names: struck through
 * for off, filled for the active tab, and a dot for a badge.
 */
export const CUSTOM_SAMPLE_ICON_NAMES = ["bell", "bell-off", "bell-dot"] as const

export const CUSTOM_SAMPLE_SIZES = [16, 20, 24] as const

export const CUSTOM_SAMPLE_STATES = [
  { label: "Off", name: "bell-off", style: "stroke" },
  { label: "Active", name: "bell", style: "fill" },
  { label: "Badged", name: "bell-dot", style: "stroke" },
] as const

/** What the set delivers, one card each, beside the glyphs above. */
export const CUSTOM_DELIVERY = [
  {
    lead: "Keyline's grid",
    rest: ": 24×24, one 2px keyline, and the same rules for corners, padding and weight as the free set.",
  },
  {
    lead: "Sizes and states",
    rest: ", proofed at 16, 20 and 24px, with the off, active and badged forms an interface needs.",
  },
  {
    lead: "SVG, Figma and React",
    rest: ": the files, a Figma file of components, and a package your engineers install like any other.",
  },
] as const

/** How a project runs, beside `CUSTOM_STEP_ICON_NAMES`. */
export const CUSTOM_STEPS = [
  {
    title: "Send one line",
    body: "The icon you need and a link to your product. That is enough to start; screenshots of where it sits help.",
  },
  {
    title: "Approve the direction",
    body: "The first icon comes back within a day, so the style is settled on a real drawing before the rest is drawn.",
  },
  {
    title: "Get the set",
    body: "SVG files, a Figma file and a React package, ready for the team to use the day they arrive.",
  },
] as const

/**
 * The questions, short. Plain strings, as `components/faq.tsx` requires.
 *
 * The first one is there for the set's own readers rather than for buyers:
 * anyone who found `/custom` from a README is asking it.
 */
export const CUSTOM_FAQ: FaqEntry[] = [
  {
    question: "Does the free set change?",
    answer:
      "No. Keyline stays free under the MIT License, and nothing about the library, its packages or its licence changes because of this work.",
  },
  {
    question: "Who owns the icons drawn for us?",
    answer:
      "You do. They are drawn for your product and are not added to the free set.",
  },
  {
    question: "Can custom icons sit beside Keyline icons?",
    answer:
      "Yes. They are drawn on the same grid with the same keyline, so a custom icon and a free one read as one set.",
  },
  {
    question: "What if we need more than 30?",
    answer:
      "Say so when you write. Larger sets are priced from the list of icons, and the first icon is credited toward them the same way.",
  },
]

/**
 * The maker's other custom offer, linked under the FAQ: animated isometric
 * scenes on Overflow, whose own `/custom` links back here.
 *
 * `www` and the trailing slash because that is the form the site serves; the
 * bare host and the unslashed path both answer with a redirect. No price in
 * the sentence: it is Overflow's to change, and a figure typed here would
 * outlive it.
 *
 * `live` switches the line off without deleting it. It was off at launch,
 * while Overflow's page still answered 404, and came on the same day once it
 * answered 200 and linked back here. Off again since 22 Dec 2026: the address
 * now lands on Overflow's free isometric drawings, which say nothing of custom
 * work, and a link from a sales page to the wrong page is worse than no link.
 * Turn it on once that offer has a page again. A check at build would not do,
 * because overflow.design challenges datacenter traffic and Vercel's builders
 * are datacenter traffic.
 */
export const CUSTOM_SEE_ALSO = {
  href: "https://www.overflow.design/custom/",
  label: "custom isometric scenes on Overflow",
  live: false,
}

/**
 * The before and after on the page: twelve icons from an open-source app as it
 * ships them, and the same twelve redrawn as one system.
 *
 * Empty until the art is supplied. Drop twelve SVGs into
 * `public/custom/case-study/before/` and twelve into `.../after/`, list their
 * paths here in matching order, and fill in the app. While either list is
 * empty the section does not render at all, so an unfinished case study never
 * reaches the page.
 *
 * `license` is the app's own, named under the "before" row: the drawings are
 * someone else's work shown for comparison, and the credit is what makes that
 * fair.
 */
export const CASE_STUDY: {
  app: { name: string; url: string; license: string }
  before: readonly string[]
  after: readonly string[]
} = {
  app: { name: "", url: "", license: "" },
  before: [],
  after: [],
}

/** How many tiles each row of the case study has. */
export const CASE_STUDY_COUNT = 12

/**
 * Which link brought a reader to `/custom`, for the two analytics events.
 *
 * A fixed list, so the Events panel groups into a handful of rows rather than
 * one per URL. It names our own links and a few hosts, never the reader.
 *
 * `?ref=` wins where it is set: the site's own links carry it, and so do the
 * READMEs, because a reader who reaches the page by a client-side navigation
 * keeps the referrer of the page they first loaded, and that would credit
 * Google for a click on the homepage.
 */
export const CUSTOM_SOURCES = [
  "home",
  "install",
  "icons",
  "no-results",
  "overflow",
  "readme",
  "npm",
  "figma",
  "x",
  "search",
  "site",
  "other",
  "direct",
] as const

export type CustomSource = (typeof CUSTOM_SOURCES)[number]

const HOSTS: [RegExp, CustomSource][] = [
  [/(^|\.)github\.com$/, "readme"],
  [/(^|\.)npmjs\.com$/, "npm"],
  [/(^|\.)figma\.com$/, "figma"],
  [/(^|\.)overflow\.design$/, "overflow"],
  [/(^|\.)(x\.com|t\.co|twitter\.com)$/, "x"],
  [/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.brave\.com|ecosia\.org)$/, "search"],
]

/**
 * Resolve the source in the browser. Called from the view and from the button.
 *
 * A page that was not the first one loaded was reached by a link on this site,
 * whatever `document.referrer` still says, so it counts as `site` unless the
 * link said more with `?ref=`.
 */
export function customSource(): CustomSource {
  const ref = new URLSearchParams(window.location.search).get("ref")
  if (ref && (CUSTOM_SOURCES as readonly string[]).includes(ref)) {
    return ref as CustomSource
  }

  const [first] = performance.getEntriesByType(
    "navigation"
  ) as PerformanceNavigationTiming[]
  if (first && new URL(first.name).pathname !== window.location.pathname) {
    return "site"
  }

  if (!document.referrer) return "direct"
  const host = new URL(document.referrer).hostname
  if (host === window.location.hostname) return "site"
  return HOSTS.find(([pattern]) => pattern.test(host))?.[1] ?? "other"
}
