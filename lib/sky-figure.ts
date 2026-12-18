import type { Style } from "@/components/glyph"

/**
 * One icon as the star game needs it: its stars, the lines between them, and a
 * mask of each style for the dust to settle into.
 *
 * All of it is read off the shipped SVGs in the browser, so the game cannot
 * show a drawing the set does not have, and a redraw reaches it unasked.
 */
export type Star = { x: number; y: number; litAt: number }

export type Line = {
  from: number
  to: number
  /** The real curve between the two stars, x and y in turn, from the centre. */
  curve: number[]
  drawnAt: number
  /** Drawn from its far end, so a line always grows out of the older star. */
  flipped: boolean
}

export type Figure = {
  name: string
  stars: Star[]
  lines: Line[]
  /** Alpha of each style, `MASK` square, in `GAME_STYLES` order. */
  masks: Uint8Array[]
  /** Each style as it copies: 24px, `currentColor`. */
  markup: string[]
}

export const GAME_STYLES: readonly Style[] = [
  "stroke",
  "two-tone",
  "duotone",
  "fill",
]

export const MASK = 384

type Point = [number, number]
type Outline = { points: Point[]; closed: boolean }

/** How far, in icon units, a straight line may leave the curve it stands for. */
const TOLERANCE = 0.75

/** Stars closer than this are one star: two lines that meet share theirs. */
const SAME_STAR = 0.7

/**
 * Every subpath as points. Exports carry absolute M L H V C Z and nothing else,
 * which `raw/README.md` holds them to, so that is all this reads.
 */
function outlinesOf(svg: string): Outline[] {
  const all: Outline[] = []

  for (const [, d, rest] of svg.matchAll(/ d="([^"]+)"([^>]*)/g)) {
    const first = all.length
    let at: Point = [0, 0]
    let sub: Outline = { points: [], closed: false }

    const lineTo = (to: Point) => {
      const steps = Math.max(
        1,
        Math.ceil(Math.hypot(to[0] - at[0], to[1] - at[1]) / 0.1)
      )
      for (let i = 1; i <= steps; i++) {
        const k = i / steps
        sub.points.push([
          at[0] + (to[0] - at[0]) * k,
          at[1] + (to[1] - at[1]) * k,
        ])
      }
      at = to
    }

    for (const [, command, args] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
      const n = (args.match(/-?[\d.]+/g) ?? []).map(Number)
      if (command === "M") {
        at = [n[0], n[1]]
        sub = { points: [at], closed: false }
        all.push(sub)
        for (let i = 2; i < n.length; i += 2) lineTo([n[i], n[i + 1]])
      } else if (command === "L") {
        for (let i = 0; i < n.length; i += 2) lineTo([n[i], n[i + 1]])
      } else if (command === "H") {
        for (const x of n) lineTo([x, at[1]])
      } else if (command === "V") {
        for (const y of n) lineTo([at[0], y])
      } else if (command === "Z") {
        lineTo(sub.points[0])
        sub.closed = true
      } else {
        for (let i = 0; i < n.length; i += 6) {
          const [ax, ay, bx, by, x, y] = n.slice(i, i + 6)
          const [sx, sy] = at
          for (let j = 1; j <= 30; j++) {
            const t = j / 30
            const v = 1 - t
            const [p, q, r, s] = [
              v * v * v,
              3 * v * v * t,
              3 * v * t * t,
              t * t * t,
            ]
            sub.points.push([
              p * sx + q * ax + r * bx + s * x,
              p * sy + q * ay + r * by + s * y,
            ])
          }
          at = [x, y]
        }
      }
    }

    // A small solid dot, an eye or a bubble, is one star and not a ring of them.
    if (rest.includes('stroke="none"')) {
      for (const dot of all.slice(first)) {
        const xs = dot.points.map((p) => p[0])
        const ys = dot.points.map((p) => p[1])
        const [l, r, t, b] = [
          Math.min(...xs),
          Math.max(...xs),
          Math.min(...ys),
          Math.max(...ys),
        ]
        if (r - l < 3 && b - t < 3) {
          dot.points = [[(l + r) / 2, (t + b) / 2]]
          dot.closed = false
        }
      }
    }
  }

  return all
}

/** The fewest points that still hold the outline (Douglas-Peucker). */
function cornersOf(points: Point[]): number[] {
  const last = points.length - 1
  const kept = new Set([0, last])

  const split = (a: number, b: number) => {
    const [dx, dy] = [points[b][0] - points[a][0], points[b][1] - points[a][1]]
    const length = Math.hypot(dx, dy)
    let worst = 0
    let index = -1
    for (let i = a + 1; i < b; i++) {
      const [ex, ey] = [
        points[i][0] - points[a][0],
        points[i][1] - points[a][1],
      ]
      const off =
        length < 1e-6
          ? Math.hypot(ex, ey)
          : Math.abs(ex * dy - ey * dx) / length
      if (off > worst) {
        worst = off
        index = i
      }
    }
    if (worst > TOLERANCE) {
      kept.add(index)
      split(a, index)
      split(index, b)
    }
  }

  if (last > 0) split(0, last)
  return [...kept].sort((a, b) => a - b)
}

async function maskOf(svg: string): Promise<Uint8Array> {
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(
    svg.replace(/(width|height)="24"/g, `$1="${MASK}"`)
  )}`
  await image.decode()

  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = MASK
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("No 2d canvas")
  context.drawImage(image, 0, 0, MASK, MASK)

  const { data } = context.getImageData(0, 0, MASK, MASK)
  const alpha = new Uint8Array(MASK * MASK)
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3]
  return alpha
}

export async function loadFigure(name: string): Promise<Figure> {
  const markup = await Promise.all(
    GAME_STYLES.map(async (style) => {
      const response = await fetch(`/svg/${style}/${name}.svg`)
      if (!response.ok) throw new Error(`${name} has no ${style}`)
      // The files are drawn at 256 in near-black, to be looked at. What copies
      // is the drawing as the set ships it.
      return (await response.text())
        .replace(/(width|height)="256"/g, '$1="24"')
        .replaceAll("#0a0a0a", "currentColor")
        .trim()
    })
  )

  const stars: Star[] = []
  const lines: Line[] = []
  const starAt = ([px, py]: Point) => {
    const [x, y] = [px - 12, py - 12]
    const found = stars.findIndex(
      (star) => Math.hypot(star.x - x, star.y - y) < SAME_STAR
    )
    return found >= 0 ? found : stars.push({ x, y, litAt: 0 }) - 1
  }

  for (const { points } of outlinesOf(markup[0])) {
    const corners = cornersOf(points)
    const ids = corners.map((corner) => starAt(points[corner]))
    for (let i = 1; i < corners.length; i++) {
      if (ids[i] === ids[i - 1]) continue
      lines.push({
        from: ids[i - 1],
        to: ids[i],
        curve: points
          .slice(corners[i - 1], corners[i] + 1)
          .flatMap(([x, y]) => [x - 12, y - 12]),
        drawnAt: 0,
        flipped: false,
      })
    }
  }

  return {
    name,
    stars,
    lines,
    markup,
    masks: await Promise.all(markup.map(maskOf)),
  }
}
