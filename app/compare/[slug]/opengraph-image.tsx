import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
  type Cell,
} from "@/components/link-card"
import { rowsCard } from "@/components/page-card"
import { findRival, RIVALS } from "@/lib/compare"
import { loadIcons, STYLES, type Icon } from "@/lib/icons"

/**
 * One comparison's card. The light line is what Keyline has over that set, and
 * the drawings show it, so no two of the six look alike. A set added to
 * `RIVALS` needs its own entry here: the build stops without one.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

type Card = {
  tail: string[]
  px: number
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
    px: 100,
    rows: (icons) =>
      named(icons, ["bell", "mic", "lock"]).map((icon) =>
        STYLES.map((style) => ({ icon, style }))
      ),
  },
  // One free style there: here a row to a style, sixteen shop icons.
  hugeicons: {
    tail: ["four free", "styles"],
    px: 88,
    rows: (icons) =>
      inRows(
        named(icons, [
          "shopping-cart",
          "credit-card",
          "package",
          "truck",
          "shopping-bag",
          "wallet",
          "tag",
          "store",
          "gift",
          "receipt",
          "coins",
          "piggy-bank",
          "handbag",
          "banknote",
          "badge-percent",
          "shopping-basket",
        ]).map((icon, i) => ({ icon, style: STYLES[Math.floor(i / 4)]! })),
        4
      ),
  },
  // Both are paid there.
  "font-awesome": {
    tail: ["duotone, sharp", "and free"],
    px: 100,
    rows: (icons) =>
      inRows(
        named(icons, [
          "archive",
          "image",
          "briefcase",
          "database",
          "printer",
          "save",
          "monitor",
          "id-badge",
          "calculator",
          "server",
          "clipboard",
          "app-window",
        ]).map((icon) => ({ icon, style: "duotone", sharp: true })),
        4
      ),
  },
  // One corner there: here each icon rounded, then sharp, in outline and fill.
  phosphor: {
    tail: ["rounded", "or sharp"],
    px: 100,
    rows: (icons) =>
      named(icons, ["radio", "tv", "cassette-tape"]).map((icon) =>
        (["stroke", "fill"] as const).flatMap((style) =>
          [false, true].map((sharp) => ({ icon, style, sharp }))
        )
      ),
  },
  // Some are filled there: here all of them.
  tabler: {
    tail: ["every icon", "filled"],
    px: 100,
    rows: (icons) =>
      inRows(
        named(icons, [
          "trophy",
          "gamepad",
          "guitar",
          "rocket",
          "sneaker",
          "drum",
          "soccer-ball",
          "joystick",
          "dumbbell",
          "whistle",
          "award",
          "tennis-ball",
        ]).map((icon) => ({ icon, style: "fill" })),
        4
      ),
  },
  // 316 there: here twenty-five subjects it has no icon for.
  heroicons: {
    tail: ["eight times", "the icons"],
    px: 80,
    rows: (icons) =>
      inRows(
        named(icons, [
          "pizza",
          "sailboat",
          "octopus",
          "umbrella",
          "guitar",
          "tent",
          "mushroom",
          "helicopter",
          "hat",
          "piano",
          "bird",
          "castle",
          "croissant",
          "microscope",
          "bus",
          "anchor",
          "sofa",
          "fish",
          "tulip",
          "teapot",
          "crown",
          "volcano",
          "sneaker",
          "backpack",
          "lighthouse",
        ]).map((icon) => ({ icon, style: "two-tone" })),
        5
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
  const rival = findRival((await params).slug)!
  const { tail, px, rows } = CARDS[rival.slug]!

  return rowsCard({
    tone: KEYLINE,
    head: ["Keyline vs", rival.name],
    tail,
    px,
    rows: rows(await loadIcons()),
  })
}
