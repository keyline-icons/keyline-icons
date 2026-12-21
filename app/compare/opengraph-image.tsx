import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { rowsCard } from "@/components/page-card"
import { loadIcons, STYLES } from "@/lib/icons"

/** The comparisons' card: one icon every way it is drawn, rounded over sharp. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const [icon] = named(await loadIcons(), ["image"])

  return rowsCard({
    tone: KEYLINE,
    head: ["Icon sets", "compared"],
    tail: ["four free", "styles"],
    rows: [false, true].map((sharp) =>
      STYLES.map((style) => ({ icon: icon!, style, sharp }))
    ),
    labels: ["Rounded", "Sharp"],
    px: 128,
  })
}
