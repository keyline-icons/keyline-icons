import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { terminalCard } from "@/components/page-card"
import { CLI_PACKAGE } from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"

/** The command line tool's card: a command, and the three files it writes. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

const NAMES = ["bell", "heart", "camera"]

export default async function Image() {
  const icons = await loadIcons()

  return terminalCard({
    tone: KEYLINE,
    head: ["Icon CLI"],
    tail: ["for your", "terminal"],
    command: [`npx ${CLI_PACKAGE}`, `add ${NAMES.join(" ")}`],
    files: named(icons, NAMES).map((icon) => ({ icon, style: "stroke" })),
  })
}
