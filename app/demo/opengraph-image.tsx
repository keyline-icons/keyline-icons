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
 * The dashboard demo's card: twelve of the drawings its sidebar, table and
 * cards are built from.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Icons in a", "shadcn/ui", "dashboard"],
    sub: "Drawn at the 16px they actually ship at",
    cells: inStyle(
      named(icons, [
        "home",
        "bar-chart",
        "folder",
        "users",
        "settings",
        "search",
        "bell",
        "calendar",
        "credit-card",
        "file-text",
        "globe",
        "mail",
      ]),
      "stroke"
    ),
  })
}
