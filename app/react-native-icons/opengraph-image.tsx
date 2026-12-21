import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { phoneCard } from "@/components/page-card"
import { loadIcons } from "@/lib/icons"

/** The React Native page's card: a phone, its app tiles and its tab bar. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return phoneCard({
    tone: KEYLINE,
    head: ["React Native", "icons"],
    tail: ["in four", "styles"],
    tiles: named(icons, [
      "map-pin",
      "podcast",
      "sun",
      "wallet",
      "music-note",
      "camera",
    ]).map((icon) => ({ icon, style: "duotone" })),
    tabs: named(icons, ["house", "compass", "bell", "user"]).map((icon, i) => ({
      icon,
      style: i ? "stroke" : "fill",
    })),
  })
}
