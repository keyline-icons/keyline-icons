import { STYLES } from "@/components/glyph"
import { snippet } from "@/lib/icon-code"
import { stylesOf } from "@/lib/icon-pages"
import { loadIcons } from "@/lib/icons"

/**
 * Each drawing as a file, `/svg/<style>/<name>.svg`, so an icon page can show
 * it as an image a search engine can index.
 *
 * Every drawing on the site is inline SVG, which Google Images does not index:
 * on 29 Nov 2026 the set had never earned an image-search click, and the icon
 * pages took 6,500 impressions a month at 0.7% CTR for searches like "circle
 * star" that want to see the drawing. These files are what the icon page's
 * styles row and the sitemap's image entries point at.
 *
 * Rounded corners only: one file per style is enough for search, and the sharp
 * twins would double the build's output for nothing a search result shows.
 * `currentColor` is resolved to ink because an `<img>` has no colour to
 * inherit; the page inverts it in dark mode. 256 pixels as the intrinsic size,
 * since image search passes over 24-pixel files as thumbnails, and the viewBox
 * keeps the drawing exact at any size.
 *
 * Built at deploy, like `app/icon-art`; a made-up name is a 404 from the router.
 */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await loadIcons()).flatMap((icon) =>
    stylesOf(icon).map((style) => ({ style, file: `${icon.name}.svg` }))
  )
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ style: string; file: string }> }
) {
  const { style: requested, file } = await params
  const style = STYLES.find((known) => known === requested)
  const name = file.replace(/\.svg$/, "")
  const icon = (await loadIcons()).find((candidate) => candidate.name === name)
  const art = style && icon?.art[style]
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
