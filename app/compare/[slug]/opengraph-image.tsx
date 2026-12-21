import { notFound } from "next/navigation"

import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
  type Cell,
} from "@/components/link-card"
import { versusCard } from "@/components/page-card"
import { findRival, RIVALS } from "@/lib/compare"
import { loadIcons, STYLES, type Icon } from "@/lib/icons"

/**
 * One comparison's card: the two marks, tile to tile, over our drawings. The
 * light line is what Keyline has over that set and the drawings show it, so no
 * two of the six look alike. A set added to
 * `RIVALS` needs its own entry here: the build stops without one.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

type Card = {
  tail: string[]
  rows: (icons: readonly Icon[]) => Cell[][]
}

/** The list cut into rows of `across`. */
const inRows = (cells: Cell[], across: number) =>
  Array.from({ length: Math.ceil(cells.length / across) }, (_, i) =>
    cells.slice(i * across, (i + 1) * across)
  )

const CARDS: Record<string, Card> = {
  // One outline there: here each icon in all four styles.
  lucide: {
    tail: ["four styles", "or one"],
    rows: (icons) =>
      named(icons, ["bell", "lock"]).map((icon) =>
        STYLES.map((style) => ({ icon, style }))
      ),
  },
  // One free style there: here a column to a style, eight shop icons.
  hugeicons: {
    tail: ["four free", "styles"],
    rows: (icons) =>
      inRows(
        named(icons, [
          "shopping-cart",
          "wallet",
          "gift",
          "handbag",
          "package",
          "tag",
          "piggy-bank",
          "badge-percent",
        ]).map((icon, i) => ({ icon, style: STYLES[i % 4]! })),
        4
      ),
  },
  // Both are paid there.
  "font-awesome": {
    tail: ["duotone, sharp", "and free"],
    rows: (icons) =>
      inRows(
        named(icons, [
          "archive",
          "image",
          "briefcase",
          "printer",
          "save",
          "monitor",
          "calculator",
          "clipboard",
        ]).map((icon) => ({ icon, style: "duotone", sharp: true })),
        4
      ),
  },
  // One corner there: here each icon rounded, then sharp, in outline and fill.
  phosphor: {
    tail: ["rounded", "or sharp"],
    rows: (icons) =>
      named(icons, ["radio", "tv"]).map((icon) =>
        (["stroke", "fill"] as const).flatMap((style) =>
          [false, true].map((sharp) => ({ icon, style, sharp }))
        )
      ),
  },
  // Some are filled there: here all of them.
  tabler: {
    tail: ["every icon", "filled"],
    rows: (icons) =>
      inRows(
        named(icons, [
          "trophy",
          "gamepad",
          "guitar",
          "rocket",
          "sneaker",
          "soccer-ball",
          "whistle",
          "award",
        ]).map((icon) => ({ icon, style: "fill" })),
        4
      ),
  },
  // 316 there: here eight subjects it has no icon for.
  heroicons: {
    tail: ["eight times", "the icons"],
    rows: (icons) =>
      inRows(
        named(icons, [
          "pizza",
          "sailboat",
          "octopus",
          "umbrella",
          "tent",
          "mushroom",
          "castle",
          "tulip",
        ]).map((icon) => ({ icon, style: "two-tone" })),
        4
      ),
  },
}

export const generateStaticParams = () =>
  RIVALS.map((rival) => ({ slug: `keyline-vs-${rival.slug}` }))

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const rival = findRival((await params).slug)

  if (!rival) notFound()

  const { tail, rows } = CARDS[rival.slug]!

  return versusCard({
    tone: KEYLINE,
    head: ["Keyline vs", rival.name],
    tail,
    logo: rival.logo,
    rows: rows(await loadIcons()),
  })
}
