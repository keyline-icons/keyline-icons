import {
  inStyle,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { loadIcons } from "@/lib/icons"

/**
 * The phone demo's card: twelve of the drawings its screens are built from.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Icons on a", "phone screen"],
    sub: "The set in an app instead of a grid",
    cells: inStyle(
      named(icons, [
        "smartphone",
        "lock",
        "unlock",
        "user",
        "user-check",
        "user-plus",
        "moon",
        "settings",
        "menu",
        "circle-bar-chart",
        "square-trending-up",
        "circle-check",
      ]),
      "stroke"
    ),
  })
}
