import {
  inStyle,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { loadIcons, SET_RELEASES } from "@/lib/icons"

/**
 * The changelog's card: the first new drawing of each of the latest releases,
 * newest first, as the page lists them.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()
  const leads = [
    ...new Set(SET_RELEASES.flatMap((release) => release.names.slice(0, 1))),
  ]

  return linkCard({
    tone: KEYLINE,
    head: ["Changelog"],
    sub: "Releases, new drawings and announcements, newest first",
    cells: inStyle(named(icons, leads).slice(0, 12), "stroke"),
  })
}
