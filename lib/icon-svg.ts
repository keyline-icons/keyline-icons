import "server-only"

import { artOf, STYLES, type Corners } from "@/components/glyph"
import { snippet } from "@/lib/icon-code"
import { sharpStylesOf, stylesOf } from "@/lib/icon-pages"
import { loadIcons } from "@/lib/icons"

/**
 * Each drawing as a file, `/svg/<style>/<name>.svg` and, for the sharp twin,
 * `/svg/sharp/<style>/<name>.svg`, so an icon page can show it as an image a
 * search engine can index. Both routes under `app/svg/` are this, one per
 * corner treatment.
 *
 * Every drawing on the site is inline SVG, which Google Images does not index:
 * on 29 Nov 2026 the set had never earned an image-search click, and the icon
 * pages took 6,500 impressions a month at 0.7% CTR for searches like "circle
 * star" that want to see the drawing. These files are what the icon page's
 * styles rows and the sitemap's image entries point at.
 *
 * Sharp was left out at first, as twins that would double the build's output
 * for nothing a search result shows. On 17 Dec 2026 the audit found sharp on
 * the icon pages only as the panel's switch label, never in a sentence or a
 * picture, and never once in Search Console, so the pages now show both
 * treatments and the sharp files exist.
 *
 * `currentColor` is resolved to ink because an `<img>` has no colour to
 * inherit; the page inverts it in dark mode. 256 pixels as the intrinsic size,
 * since image search passes over 24-pixel files as thumbnails, and the viewBox
 * keeps the drawing exact at any size. The root attributes come with the art,
 * so a sharp file carries its own butt caps and mitred joins.
 *
 * Built at deploy, like `app/icon-art`; a made-up name is a 404 from the router.
 */
export async function iconSvgParams(corners: Corners) {
  return (await loadIcons()).flatMap((icon) =>
    (corners === "sharp" ? sharpStylesOf(icon) : stylesOf(icon)).map(
      (style) => ({ style, file: `${icon.name}.svg` })
    )
  )
}

export async function iconSvgResponse(
  requested: string,
  file: string,
  corners: Corners
) {
  const style = STYLES.find((known) => known === requested)
  const name = file.replace(/\.svg$/, "")
  const icon = (await loadIcons()).find((candidate) => candidate.name === name)
  const art = style && icon && artOf(icon, style, corners)
  if (!style || !icon || !art || !file.endsWith(".svg")) {
    return new Response(null, { status: 404 })
  }

  const markup = snippet("svg", icon.name, style, art, {
    size: 256,
    stroke: 2,
    pm: "npm",
  }).replace(/currentColor/g, "#0a0a0a")

  return new Response(markup, {
    headers: {
      "Content-Type": "image/svg+xml",
      // A day, as `/wallpapers` has: the name is not content-hashed, so a
      // redrawn icon has to be able to reach a reader who has the old file.
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  })
}
