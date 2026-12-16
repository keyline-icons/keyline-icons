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
 * The install page's card: the drawings of getting a package into a project,
 * under the page's heading.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Install", "the icons"],
    tail: ["in React or", "shadcn/ui"],
    cells: inStyle(
      named(icons, [
        "terminal",
        "package",
        "code",
        "copy",
        "download",
        "check",
        "braces",
        "folder",
        "file-code",
        "clipboard",
        "package-check",
        "cloud-download",
      ]),
      "stroke"
    ),
  })
}
