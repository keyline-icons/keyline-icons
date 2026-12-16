import {
  inFourStyles,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { loadIcons } from "@/lib/icons"

/**
 * The homepage's card, and the legal pages' through their re-exports.
 *
 * A file convention that covers this segment only: `opengraph-image` does not
 * reach a child segment, which is why every kind of page has a route file of
 * its own. The look is `components/link-card.tsx`.
 *
 * The headline is the page's `h1` word for word, so a reader who clicks
 * arrives at the sentence they were shown. Three drawings in their four
 * styles, because four styles is the claim.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Free icons", "for shadcn/ui,"],
    tail: ["four styles,", "two corners"],
    cells: inFourStyles(named(icons, ["bell", "calendar", "map-pin"])),
  })
}
