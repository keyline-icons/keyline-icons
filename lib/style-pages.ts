import type { Style } from "@/components/glyph"
import { SET_LICENSE } from "@/lib/site-chrome"

/**
 * A page for each of the two styles a search names, at `/styles/<slug>`.
 *
 * "duotone icons" and "two tone icons" are searches people make, and the set
 * had nowhere for them to land: a style was a filter on `/icons`, whose
 * `?style=` variants canonical back to the bare grid, and the landing page's
 * styles heading was the only place either word appeared on an indexable page.
 * On 15 Dec 2026 Search Console had the set at position 71 for "duotone", and
 * the pages that rank for both searches are each about that one style: Font
 * Awesome's docs for its paid duotone, Material's two-tone, marketplace
 * listings, a Dribbble shot, even a bank's own icon page. None of them draws a
 * set of thousands in the style, free. These pages do.
 *
 * Stroke and fill have no page. "Stroke icons" is the whole set, which `/icons`
 * already is, and neither word sets these drawings apart from every other
 * free set the way the two in-between styles do.
 *
 * No runtime import beyond the licence name, because the landing page's style
 * cards are a client component and link here: anything this file pulls in
 * ships to every visitor's browser.
 */
export const STYLES_PATH = "/styles"

export type StylePage = {
  style: Style
  slug: string
  /** "two-tone": goes before "icons" in a title and in prose. */
  phrase: string
  /** "Two-tone icons": the page's heading. */
  heading: string
  /**
   * What sets the style apart, in the words a meta description has room for.
   * The fuller sentence is `STYLE_BLURBS` in `lib/home.ts`, which the landing
   * page's card and this page's lead both print.
   */
  summary: string
}

export const STYLE_PAGES: readonly StylePage[] = [
  {
    style: "two-tone",
    slug: "two-tone",
    phrase: "two-tone",
    heading: "Two-tone icons",
    summary: "2px outlines over a pale plate, for weight without going solid",
  },
  {
    style: "duotone",
    slug: "duotone",
    phrase: "duotone",
    heading: "Duotone icons",
    summary: "no outline, a grey body with the detail in black",
  },
]

export const styleHref = (page: Pick<StylePage, "slug">) =>
  `${STYLES_PATH}/${page.slug}`

export const styleBySlug = (slug: string) =>
  STYLE_PAGES.find((page) => page.slug === slug)

/** The page a style links to, or `undefined` for stroke and fill. */
export const stylePageOf = (style: Style) =>
  STYLE_PAGES.find((page) => page.style === style)

/**
 * The meta description, as long as 160 characters allow: the count and the
 * style, what it looks like, then what every drawing comes as.
 */
export function styleDescription(page: StylePage, count: number): string {
  const lead = `${count.toLocaleString("en-US")} free ${page.phrase} icons: ${page.summary}.`
  const corners = " Rounded or sharp,"
  return (
    [
      `${lead}${corners} ${SET_LICENSE} licensed, as SVG, JSX or React components.`,
      `${lead}${corners} ${SET_LICENSE} licensed, as SVG or React.`,
      `${lead} ${SET_LICENSE} licensed.`,
    ].find((candidate) => candidate.length <= 160) ?? lead
  )
}
