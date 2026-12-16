import {
  inStyle,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  SITE_CARD_ALT,
  spread,
} from "@/components/link-card"
import { loadIcons } from "@/lib/icons"

/**
 * The browser's card: twelve drawings stepped evenly through the whole set,
 * under the page's own heading. A sibling of `[name]/opengraph-image.tsx`,
 * not a parent of it.
 *
 * The heading carries the count, and the count changes with every release
 * while this file does not, so the count is the image's id: a new number is a
 * new address, and no cache goes on showing the old one.
 */
export async function generateImageMetadata() {
  const total = (await loadIcons()).length

  return [
    {
      id: `n${total}`,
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
  const pool = icons.filter((icon) => icon.container === "regular")

  return linkCard({
    tone: KEYLINE,
    head: [`Browse ${icons.length.toLocaleString("en-US")}`, "free icons"],
    sub: "Stroke, two-tone, duotone and fill, rounded or sharp",
    cells: inStyle(spread(pool, 12), "stroke"),
  })
}
