import {
  inFourStyles,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { findRival, RIVALS } from "@/lib/compare"
import { loadIcons } from "@/lib/icons"

/** One comparison's card: the two names, over drawings in all four styles. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export const generateStaticParams = () =>
  RIVALS.map((rival) => ({ slug: `keyline-vs-${rival.slug}` }))

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const rival = findRival((await params).slug)
  const icons = await loadIcons()

  return linkCard({
    tone: KEYLINE,
    head: ["Keyline vs", rival?.name ?? "the rest"],
    tail: ["four free", "styles"],
    cells: inFourStyles(named(icons, ["camera", "calendar", "house"])),
  })
}
