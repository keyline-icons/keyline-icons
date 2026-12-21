import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { tagsCard } from "@/components/page-card"
import { loadIcons, STYLES } from "@/lib/icons"

/** The React page's card: four icons beside their tags, one in each style. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return tagsCard({
    tone: KEYLINE,
    head: ["React", "icons"],
    tail: ["in four", "styles"],
    cells: named(icons, ["atom", "blocks", "code", "layers"]).map(
      (icon, i) => ({ icon, style: STYLES[i]! })
    ),
  })
}
