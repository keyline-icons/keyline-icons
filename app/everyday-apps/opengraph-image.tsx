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

/** The everyday apps' card: a play, a chat and a place, in all four styles. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Your everyday", "apps, redrawn"],
    tail: ["four free", "styles"],
    cells: inFourStyles(named(icons, ["square-play", "messages", "map-pin"])),
  })
}
