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
 * The custom page's card: the drawings its own examples show, a bell in its
 * states and the shapes a product set is made of.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Custom icon sets", "for product teams,"],
    tail: ["drawn on the", "Keyline grid"],
    cells: inStyle(
      named(icons, [
        "bell",
        "bell-dot",
        "bell-off",
        "grid-3x3",
        "home",
        "layers",
        "mail",
        "navigation",
        "package",
        "pen",
        "send",
        "vector-point-pen",
      ]),
      "stroke"
    ),
  })
}
