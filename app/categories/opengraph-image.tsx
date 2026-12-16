import {
  inStyle,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  SITE_CARD_ALT,
  spread,
} from "@/components/link-card"
import {
  CATEGORY_PAGES,
  categoryIcons,
  categorySamples,
} from "@/lib/icon-categories"
import { loadIcons } from "@/lib/icons"

/**
 * The hub's card: the lead drawing of twelve shelves, stepped through the A
 * to Z, under the hub's heading. The count is in the image's id for the
 * reason `app/icons/opengraph-image.tsx` gives.
 */
export async function generateImageMetadata() {
  const total = (await loadIcons()).length

  return [
    {
      id: `n${total}-${CATEGORY_PAGES.length}`,
      alt: SITE_CARD_ALT,
      size: LINK_CARD_SIZE,
      contentType: LINK_CARD_TYPE,
    },
  ]
}

export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()
  const leads = spread(CATEGORY_PAGES, 12).flatMap((page) =>
    categorySamples(categoryIcons(page, icons), 1)
  )

  return linkCard({
    tone: KEYLINE,
    head: ["Icons by", "category"],
    sub: `${icons.length.toLocaleString("en-US")} icons on ${CATEGORY_PAGES.length} shelves`,
    cells: inStyle(leads, "stroke"),
  })
}
