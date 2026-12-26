import { ImageResponse } from "next/og"

import { BrandMarkFlat } from "@/components/brand-mark"
import { CATEGORY_PAGES } from "@/lib/icon-categories"
import { snippet } from "@/lib/icon-code"
import { categoryOf } from "@/lib/icon-taxonomy"
import { SET_RELEASES, STYLES, type Icon, type Style } from "@/lib/icons"
import { SET_TITLE } from "@/lib/site-chrome"

/**
 * The picture a link to this site unfurls into, one look for every page.
 *
 * Words on the left, the page's own drawings drawn big on the right: a shelf
 * shows its shelf, a style page its style, a release its new drawings in all
 * four styles. Picked by Zafar on 16 Dec 2026 over two other looks (a wall of
 * small drawings round a centred message, and a dark field). Until then 126
 * pages shared one text-only card, so a link to a shelf, a release or a demo
 * unfurled into the same words and no drawing at all, on an icon set's site.
 *
 * Each route says which drawings and which words; this file says how they
 * look, so the family stays one family.
 *
 * **Colour says which part of the set a page is about.** Keyline's own blue
 * for a page about the whole set; one of four colours from his poster set for
 * a page about a part of it, a shelf, a style or a release, in an order that
 * never gives two neighbours the same one. An icon's card wears its shelf's.
 * Sky and indigo from that set are left out: beside Keyline's blue they read
 * as the same colour, and then the colour stops meaning anything.
 *
 * Rendered by Satori, which is not a browser: flexbox only, an explicit
 * `display: "flex"` on anything with more than one child, no CSS variables
 * and no Tailwind. The hex values are Tailwind's v4 tones, resolved: violet,
 * emerald, amber and rose at 600 for drawings and 700 for words.
 *
 * **A route file's text is its picture's address.** Next stamps
 * `opengraph-image?<hash>` with a hash of the route file's own source, not of
 * the picture, so a page whose file did not change keeps its old address and
 * X, Slack and LinkedIn keep showing the old picture from their caches. A page
 * that shows a count carries the count in its image id for the same reason:
 * the number changes with every release while the file does not.
 *
 * **One card is a finished file.** `/everyday-apps` shows whole apps, photos
 * and all, and `ImageResponse` writes nothing but PNG: that card was 648 KB,
 * over the 600 WhatsApp shows a picture up to. Since 22 Dec 2026 it is a JPEG
 * beside its page, the same card saved at quality 92, at 222 KB. Its words are
 * in the picture. To change them, take `pictureCard` and `public/apps/card.png`
 * from 997436995, render the card once and save it over both files.
 */

export const LINK_CARD_SIZE = { width: 1200, height: 630 }
export const LINK_CARD_TYPE = "image/png"

/** The words a card is described by, unchanged from the one card all 126 pages shared. */
export const SITE_CARD_ALT = `${SET_TITLE}: free icons for shadcn/ui, four styles, two corners`

export type Tone = { ink: string; head: string }

/** `--primary` in the light theme: a page about the whole set. */
export const KEYLINE: Tone = { ink: "#006aa5", head: "#006aa5" }

/** Violet, emerald, amber and rose: a page about a part of the set. */
export const TONES: readonly Tone[] = [
  { ink: "#7f22fe", head: "#7008e7" },
  { ink: "#009966", head: "#007a55" },
  { ink: "#e17100", head: "#bb4d00" },
  { ink: "#ec003f", head: "#c70036" },
]

/**
 * A shelf's colour, by its place in the A to Z the rail uses, counted from
 * Actions. 3D opened ahead of it on 26 Dec 2026 and took the last colour, so
 * the other forty-two kept theirs; the last shelf ends on the second, so it and
 * the first differ too. A drawing on no shelf with a page takes Keyline's blue.
 */
export function shelfTone(label: string): Tone {
  const index = CATEGORY_PAGES.findIndex((page) => page.label === label)
  return index < 0 ? KEYLINE : TONES[(index + TONES.length - 1) % TONES.length]!
}

/** A release's colour, counted from the oldest so it keeps it as new ones arrive. */
export function releaseTone(version: string): Tone {
  const index = SET_RELEASES.findIndex((release) => release.version === version)
  if (index < 0) return KEYLINE
  return TONES[(SET_RELEASES.length - 1 - index) % TONES.length]!
}

export const styleTone = (style: Style): Tone =>
  TONES[Math.max(0, STYLES.indexOf(style) - 1) % TONES.length]!

/** `sharp` asks for the square-cornered drawing; left out, it is the rounded one. */
export type Cell = { icon: Icon; style: Style; sharp?: boolean }

/** The drawings with these names, in this order; a name the set has lost drops out. */
export function named(icons: readonly Icon[], names: readonly string[]) {
  const byName = new Map(icons.map((icon) => [icon.name, icon]))
  return names.flatMap((name) => byName.get(name) ?? [])
}

/** `count` entries stepped evenly through the list, so a sample covers all of it. */
export function spread<T>(list: readonly T[], count: number): T[] {
  if (list.length <= count) return [...list]
  const step = list.length / count
  return Array.from({ length: count }, (_, i) => list[Math.floor(i * step)]!)
}

const CELLS = 12

/**
 * Twelve places in one style. A shelf with fewer than twelve drawings fills
 * the rest with the same drawings in the next style rather than leaving holes.
 */
export function inStyle(icons: readonly Icon[], style: Style): Cell[] {
  if (!icons.length) return []
  const first = STYLES.indexOf(style)
  return Array.from({ length: CELLS }, (_, i) => ({
    icon: icons[i % icons.length]!,
    style:
      icons.length >= CELLS
        ? style
        : STYLES[(first + Math.floor(i / icons.length)) % STYLES.length]!,
  }))
}

/** Three drawings, one to a row, each in the four styles. */
export function inFourStyles(icons: readonly Icon[]): Cell[] {
  return icons
    .slice(0, CELLS / STYLES.length)
    .flatMap((icon) => STYLES.map((style) => ({ icon, style })))
}

/**
 * The drawing as its own SVG document in a data URI, through the builder the
 * icon page's Copy button uses, so a card never shows a shape the site does
 * not hand out. Satori has no inline paths, and a data URI has no cascade, so
 * `currentColor` is resolved on the way in.
 */
export function drawing(
  { icon, style, sharp }: Cell,
  color: string,
  px: number
) {
  const art =
    (sharp ? icon.sharp?.[style] : icon.art[style]) ?? icon.art.stroke!
  const markup = snippet("svg", icon.name, style, art, {
    size: px,
    stroke: 2,
    pm: "npm",
  }).replace(/currentColor/g, color)
  return `data:image/svg+xml;base64,${Buffer.from(markup).toString("base64")}`
}

const W = LINK_CARD_SIZE.width
export const H = LINK_CARD_SIZE.height
export const PAD = 64
/** The words' column. The drawings get the rest, less a 40px gutter. */
const TEXT = 440
export const ART = W - 2 * PAD - TEXT - 40
export const MUTED = "#737373"

/**
 * What X takes off the bottom of a card. It prints the site's address over
 * the picture's bottom left corner, which is where the words ended: until
 * 23 Dec 2026 every card on this file lost its last line under it. The words
 * stop above the label now, and the drawings beside them stay where they were.
 */
const LABEL = 48
const MARK = 48
/** The air between the mark and the headline, at the least. */
const AIR = 56
const LEADING = 1.04
/** A plain line under the headline, at its two rows. */
const SUB = { size: 30, leading: 1.3, above: 22 }

/**
 * The largest size at which the longest line still fits the column and the
 * rows still fit under the mark. Lines are broken by hand in the routes, so no
 * word is ever left alone on a row; Geist at this tracking runs a little under
 * half an em a character.
 */
const fit = (lines: readonly string[], sub: boolean) =>
  Math.max(
    40,
    Math.min(
      96,
      Math.floor(TEXT / (Math.max(...lines.map((l) => l.length)) * 0.48)),
      Math.floor(
        (H -
          2 * PAD -
          LABEL -
          MARK -
          AIR -
          (sub ? SUB.above + 2 * SUB.size * SUB.leading : 0)) /
          (lines.length * LEADING)
      )
    )
  )

export type Words = {
  tone: Tone
  /** The headline, a row to an entry, in the page's colour. */
  head: readonly string[]
  /** Its second half, a row to an entry, a step lighter. */
  tail?: readonly string[]
  /** One plain line under it. */
  sub?: string
}

export function Words({ tone, head, tail = [], sub }: Words) {
  const size = fit([...head, ...tail], Boolean(sub))
  const row = { fontSize: size, letterSpacing: -2.5, lineHeight: LEADING }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: TEXT,
        height: H - 2 * PAD - LABEL,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <BrandMarkFlat size={MARK} color={KEYLINE.ink} />
        <div style={{ fontSize: 34, color: MUTED, letterSpacing: -0.5 }}>
          {SET_TITLE}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {head.map((line) => (
          <div key={line} style={{ ...row, color: tone.head }}>
            {line}
          </div>
        ))}
        {tail.map((line) => (
          <div key={line} style={{ ...row, color: tone.ink, opacity: 0.75 }}>
            {line}
          </div>
        ))}
        {sub && (
          <div
            style={{
              fontSize: SUB.size,
              color: MUTED,
              lineHeight: SUB.leading,
              marginTop: SUB.above,
            }}
          >
            {sub}
          </div>
        )}
      </div>
    </div>
  )
}

export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: PAD,
        background: "#ffffff",
      }}
    >
      {children}
    </div>
  )
}

/**
 * A page's card: twelve drawings, four across and three down, at 100px, the
 * size at which they still read in a phone feed a quarter as wide.
 */
export function linkCard({ cells, ...words }: Words & { cells: Cell[] }) {
  const cw = ART / 4
  const ch = (H - 2 * PAD) / 3
  const rows = [cells.slice(0, 4), cells.slice(4, 8), cells.slice(8, 12)]

  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: "flex", width: ART, height: ch }}>
            {row.map((cell) => (
              <div
                key={`${cell.icon.name}-${cell.style}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: cw,
                  height: ch,
                }}
              >
                {/* Satori renders `img`, not `next/image`. */}
                <img
                  src={drawing(cell, words.tone.ink, 100)}
                  width={100}
                  height={100}
                  alt=""
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/**
 * A long name breaks after a hyphen, so `calendar-arrow-right` reads as two
 * rows at a size worth reading rather than one row at a size that is not.
 */
function nameLines(name: string, width = 13) {
  if (name.length <= width) return [name]
  const lines: string[] = []
  let line = ""
  for (const part of name.split("-")) {
    const next = line ? `${line}-${part}` : part
    if (line && next.length > width) {
      lines.push(`${line}-`)
      line = part
    } else line = next
  }
  lines.push(line)
  return lines.length > 3 ? [name] : lines
}

/**
 * An icon page's card: the drawing in its four styles, two by two, beside its
 * name. The card it replaces drew stroke alone under a line promising four.
 */
export function iconLinkCard(icon: Icon) {
  const tone = shelfTone(categoryOf(icon.base))

  return new ImageResponse(
    <Frame>
      <Words
        tone={tone}
        head={nameLines(icon.name)}
        sub="Four styles, rounded or sharp"
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {[STYLES.slice(0, 2), STYLES.slice(2)].map((pair, r) => (
          <div
            key={r}
            style={{ display: "flex", width: ART, height: (H - 2 * PAD) / 2 }}
          >
            {pair.map((style) => (
              <div
                key={style}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: ART / 2,
                }}
              >
                <img
                  src={drawing({ icon, style }, tone.ink, 190)}
                  width={190}
                  height={190}
                  alt=""
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}
