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
 * The showcase's card: the drawings of the interfaces it collects, windows,
 * panels, phones and what goes in them.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Showcase"],
    sub: "Interfaces built with Keyline Icons",
    cells: inStyle(
      named(icons, [
        "layout-dashboard",
        "panel-left",
        "smartphone",
        "cursor-window",
        "image",
        "app-window",
        "monitor",
        "inbox",
        "calendar",
        "message-square",
        "bar-chart",
        "users",
      ]),
      "stroke"
    ),
  })
}
