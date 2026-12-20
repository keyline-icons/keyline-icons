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

/** The MCP page's card: an agent, and the drawings it goes looking for. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Icon MCP", "server"],
    tail: ["for your", "coding agent"],
    cells: inStyle(
      named(icons, [
        "bot",
        "terminal",
        "plug",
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
