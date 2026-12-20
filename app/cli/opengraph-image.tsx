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

/** The command line tool's card: the files it writes, and some of the icons. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Icon CLI"],
    tail: ["for your", "terminal"],
    cells: inStyle(
      named(icons, [
        "terminal",
        "folder",
        "file",
        "search",
        "sparkles",
        "code",
        "bin",
        "calendar",
        "camera",
        "package",
        "copy",
        "check",
      ]),
      "duotone"
    ),
  })
}
