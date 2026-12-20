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

/** The React Native page's card: the same three drawings as the React one,
    because the package is the same set. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["React Native", "icons"],
    tail: ["in four", "styles"],
    cells: inFourStyles(named(icons, ["camera", "calendar", "house"])),
  })
}
