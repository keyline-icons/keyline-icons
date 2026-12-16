import { notFound } from "next/navigation"

import {
  inStyle,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  SITE_CARD_ALT,
  spread,
  styleTone,
} from "@/components/link-card"
import {
  CATEGORY_PAGES,
  categoryIcons,
  categorySamples,
} from "@/lib/icon-categories"
import { loadIcons } from "@/lib/icons"
import { styleBySlug } from "@/lib/style-pages"

/**
 * A style page's card: a drawing from each of twelve shelves, in the style the
 * page is about. The second drawing a shelf leads with rather than the first,
 * because the first is often its plainest shape and shows the least of a plate.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = styleBySlug(slug)

  if (!page) notFound()

  const icons = await loadIcons()
  const drawings = spread(CATEGORY_PAGES, 12).flatMap((shelf) =>
    categorySamples(categoryIcons(shelf, icons), 2).slice(-1)
  )

  return linkCard({
    tone: styleTone(page.style),
    head: [page.heading.replace(/ icons$/, ""), "icons"],
    sub: page.summary.charAt(0).toUpperCase() + page.summary.slice(1),
    cells: inStyle(drawings, page.style),
  })
}
