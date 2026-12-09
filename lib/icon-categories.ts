import { CATEGORIES, categoryOf, type CategoryLabel } from "@/lib/icon-taxonomy"
import { listOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"
import { SET_LICENSE } from "@/lib/site-chrome"

/**
 * A page per shelf, at `/categories/<slug>`.
 *
 * The shelves were a filter on `/icons` and nothing else, so a search for
 * "weather icons" had no page here to land on: the grid is one address for
 * every shelf, and the icon pages each answer for one drawing. Search Console
 * showed the gap from the other side (29 Nov 2026): the set's non-brand
 * clicks were icon names, and generic "<topic> icons" queries found nothing.
 * Each shelf already has a sentence of its own (`blurb`, written for the Figma
 * catalogue), a list of real drawings and a count, which is what keeps these
 * from being doorway pages.
 *
 * Not under `/icons/<slug>`, which is where an icon's own page lives: `mail`,
 * `home` and `time` are drawings as well as shelves, so the two would collide.
 *
 * Derived from `CATEGORIES`, so a shelf opened there has a page the next build
 * without a second edit. The one exception is the review shelf, below.
 */
export const CATEGORIES_PATH = "/categories"

/**
 * The review shelf. It is opened in `CATEGORIES` for a batch and closed again
 * when the batch is passed, and every name on it is also on its real shelf, so
 * a page for it would be a page that vanishes and duplicates others while it
 * lasts.
 */
const REVIEW_SHELF: string = "New"

/**
 * What a shelf is called in a sentence and a search, where the label reads
 * wrong. People search "arrow icons", not "arrows icons", so the plural labels
 * go singular here; the rest are the label in lower case, which is the
 * fallback. Keyed by label so a renamed shelf fails `tsc` here rather than
 * quietly falling back.
 */
const PHRASES: Partial<Record<CategoryLabel, string>> = {
  AI: "AI",
  Arrows: "arrow",
  "Chevrons & Carets": "chevron and caret",
  Git: "Git",
  Files: "file",
  Maps: "map",
  Charts: "chart",
  Diagrams: "diagram",
  Devices: "device",
  Pointers: "pointer",
  Users: "user",
  Actions: "action",
  Controls: "control",
  Symbols: "symbol",
  "Food & Drink": "food and drink",
  Tools: "tool",
  Shapes: "shape",
  Animals: "animal",
}

export type CategoryPage = {
  label: CategoryLabel
  slug: string
  /** "arrow", "food and drink": goes before "icons" in prose. */
  phrase: string
  /** "Arrow icons": the page's heading and its name in lists. */
  heading: string
  /** The shelf's own sentence, from `CATEGORIES`. */
  blurb: string
}

/** `Food & Drink` to `food-and-drink`. */
const slugOf = (label: string) =>
  label
    .toLowerCase()
    .replace(/\s*&\s*/g, "-and-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

const capitalised = (phrase: string) =>
  phrase.charAt(0).toUpperCase() + phrase.slice(1)

/**
 * Every shelf with a page, A to Z by label: the order the rail and both design
 * files use, so the hub reads like the rail it stands in for.
 */
export const CATEGORY_PAGES: readonly CategoryPage[] = CATEGORIES.filter(
  (category) => category.label !== REVIEW_SHELF
)
  .map((category) => {
    const phrase = PHRASES[category.label] ?? category.label.toLowerCase()
    return {
      label: category.label,
      slug: slugOf(category.label),
      phrase,
      heading: `${capitalised(phrase)} icons`,
      blurb: category.blurb,
    }
  })
  .sort((a, b) => a.label.localeCompare(b.label))

export const categoryHref = (page: Pick<CategoryPage, "slug">) =>
  `${CATEGORIES_PATH}/${page.slug}`

export const categoryBySlug = (slug: string) =>
  CATEGORY_PAGES.find((page) => page.slug === slug)

/** The page a shelf label links to, or `undefined` for Other and the review shelf. */
export const categoryPageOf = (label: string) =>
  CATEGORY_PAGES.find((page) => page.label === label)

const CONTAINER_ORDER = { regular: 0, circle: 1, square: 2 } as const

/**
 * The shelf's drawings, each family together: the plain drawing, then its
 * circled and boxed copies. A to Z by name would put every `circle-` and
 * `square-` copy in two runs of their own, away from what they hold.
 */
export function categoryIcons<
  T extends Pick<Icon, "name" | "base" | "container">,
>(page: Pick<CategoryPage, "label">, icons: readonly T[]): T[] {
  return icons
    .filter((icon) => categoryOf(icon.base) === page.label)
    .sort(
      (a, b) =>
        a.base.localeCompare(b.base) ||
        CONTAINER_ORDER[a.container] - CONTAINER_ORDER[b.container]
    )
}

/**
 * A few drawings that stand for the shelf, for a sentence and the hub's
 * cards: one-word names first, ranked by how many of the shelf's names start
 * with them. `cloud` leads Weather because ten names grow out of it; a
 * one-off leads nothing. Among names of one stem the shorter leads, so Git
 * says `git-branch` before `git-arrow-right`.
 */
export function categorySamples<
  T extends Pick<Icon, "name" | "base" | "container">,
>(icons: readonly T[], count: number): T[] {
  const bases = [...new Set(icons.map((icon) => icon.base))]
  const stems = new Map<string, number>()
  for (const base of bases) {
    const stem = base.split("-")[0]!
    stems.set(stem, (stems.get(stem) ?? 0) + 1)
  }
  const rank = (base: string) => {
    const parts = base.split("-")
    return (
      (parts.length === 1 ? 100_000 : 0) +
      (stems.get(parts[0]!) ?? 0) * 10 -
      parts.length
    )
  }
  const picked = bases
    .sort((a, b) => rank(b) - rank(a) || a.localeCompare(b))
    .slice(0, count)
  return picked.map(
    (base) =>
      icons.find(
        (icon) => icon.base === base && icon.container === "regular"
      ) ?? icons.find((icon) => icon.base === base)!
  )
}

/**
 * The meta description, as long as 160 characters allow: the count and the
 * phrase, three drawings by name, then what every drawing comes in.
 */
export function categoryDescription(
  page: CategoryPage,
  icons: readonly Pick<Icon, "name" | "base" | "container">[]
): string {
  const count = icons.length.toLocaleString("en-US")
  const named = categorySamples(icons, 3).map((icon) =>
    icon.base.replace(/-/g, " ")
  )
  const lead = `${count} free ${page.phrase} icons`
  const including = named.length > 1 ? `, including ${listOf(named)}.` : "."
  const styles = " Stroke, two-tone, duotone and fill, rounded or sharp."
  const tail = ` ${SET_LICENSE} licensed, copy as SVG or JSX.`
  return (
    [
      lead + including + styles + tail,
      lead + including + styles,
      lead + "." + styles + tail,
      lead + "." + styles,
    ].find((candidate) => candidate.length <= 160) ?? lead + "."
  )
}

/** When the shelf last changed: its newest drawing's commit date. */
export function categoryUpdated(icons: readonly Pick<Icon, "history">[]) {
  const dates = icons
    .map((icon) => icon.history?.updated)
    .filter((date): date is string => Boolean(date))
    .sort()
  return dates.at(-1)
}
