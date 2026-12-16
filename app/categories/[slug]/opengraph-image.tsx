import { notFound } from "next/navigation"

import {
  inStyle,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  shelfTone,
  SITE_CARD_ALT,
} from "@/components/link-card"
import {
  categoryBySlug,
  categoryIcons,
  categorySamples,
} from "@/lib/icon-categories"
import { loadIcons } from "@/lib/icons"

/**
 * A shelf's card: twelve of its own drawings, the ones its page leads with,
 * in the shelf's colour. Its icons' cards wear the same colour, so a shelf and
 * its drawings read as one thing wherever they are shared.
 *
 * The shelf's count is in the image's id, for the reason
 * `app/icons/opengraph-image.tsx` gives.
 */
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = categoryBySlug(slug)
  const count = page ? categoryIcons(page, await loadIcons()).length : 0

  return [
    {
      id: `n${count}`,
      alt: SITE_CARD_ALT,
      size: LINK_CARD_SIZE,
      contentType: LINK_CARD_TYPE,
    },
  ]
}

export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = categoryBySlug(slug)

  if (!page) notFound()

  const shelf = categoryIcons(page, await loadIcons())

  return linkCard({
    tone: shelfTone(page.label),
    head: [page.heading.replace(/ icons$/, ""), "icons"],
    sub: `${shelf.length} icons, each in four styles, rounded or sharp`,
    cells: inStyle(categorySamples(shelf, 12), "stroke"),
  })
}
