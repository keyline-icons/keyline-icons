import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { chatCard } from "@/components/page-card"
import { MCP_EXAMPLE_ICON_NAMES } from "@/lib/agent-setup"
import { loadIcons } from "@/lib/icons"

/**
 * The MCP page's card: someone asks for a trash icon and the agent finds it
 * under the name it has here. The four are what the server answers, in order.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()
  const [agent] = named(icons, ["bot"])

  return chatCard({
    tone: KEYLINE,
    head: ["Icon MCP", "server"],
    tail: ["for your", "coding agent"],
    ask: "Add a trash icon",
    answer: "Found it: bin",
    agent: { icon: agent!, style: "duotone" },
    found: named(icons, MCP_EXAMPLE_ICON_NAMES).map((icon) => ({
      icon,
      style: "stroke",
    })),
  })
}
