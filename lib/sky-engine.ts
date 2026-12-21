import { loadFigure, MASK, type Figure } from "@/lib/sky-figure"
import {
  BLUR_FRAGMENT,
  DEVELOP_FRAGMENT,
  ICON_FRAGMENT,
  ICON_VERTEX,
  SCREEN_VERTEX,
  SHRINK_FRAGMENT,
  VEIL_FRAGMENT,
  VEIL_VERTEX,
} from "@/lib/sky-shaders"

/**
 * The star game's sky: the dust on a WebGL canvas, the stars and the lines on a
 * 2d one above it, and the pointer joining one to the next.
 *
 * It knows nothing about React. `components/sky-game.tsx` owns the words and
 * the buttons and hears about the game through `onChange`.
 *
 * Without WebGL 2 there is no dust: the stars still join, the lines still bend
 * into the drawing, and the finished icon is a plain white one.
 */
export type SkyState = {
  phase: "loading" | "joining" | "drawn" | "leaving"
  name: string | null
  /** Index into `GAME_STYLES`. */
  style: number
  markup: string | null
  /** The player has joined enough stars by hand to need no more telling. */
  learned: boolean
  /** The comet is joining the rest, because it was asked to. */
  filling: boolean
  /** There is room between the words to draw in. Without it, only the sky. */
  playable: boolean
}

export type Sky = {
  next: () => void
  /** The same icon from the start, its stars loose again. */
  again: () => void
  /** Sends the comet round every star that is left. */
  fill: () => void
  /** On paper the dust is ink, and everything white is drawn dark. */
  setPaper: (paper: boolean) => void
  setStyle: (style: number) => void
  joinNext: () => void
  destroy: () => void
}

type Options = {
  root: HTMLElement
  names: readonly string[]
  /** Room to leave around the drawing, in CSS pixels, or null where there is
      not enough left to play in: then it is a sky and nothing else. */
  margins: () => { top: number; bottom: number } | null
  /** What is written over the sky. The dust thins out behind each of these and
      no star is put there, since a speck beside a letter reads as dirt. */
  words: () => (Element | null | undefined)[]
  onChange: (state: SkyState) => void
}

const TAU = Math.PI * 2
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x)
const ease = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const now = () => performance.now() / 1000

/* Five lights, one per icon in turn: four steps of dust, thin to thick, then the
   glow. They are the sky's own colours and not the site's tokens, which have
   the one blue. */
const rampsOf = (lights: string[][]) =>
  lights.map(
    (light) =>
      new Float32Array(
        light.flatMap((hex) =>
          [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2)
        )
      )
  )
const LIGHTS = rampsOf([
  ["#131B33", "#3C5E92", "#93BDE6", "#F0F8FF", "#4C9BEF"],
  ["#241603", "#93641A", "#F2C766", "#FFF9E4", "#F0A53C"],
  ["#1D1838", "#5F509A", "#B9A9F2", "#F8F5FF", "#8B6CF6"],
  ["#0E2424", "#2F7568", "#8AD3BD", "#EFFFF9", "#34C79A"],
  ["#2B1526", "#8A4463", "#E79BAC", "#FFF1F1", "#F0637F"],
])
/** The same five as ink, for the light theme: paler to darker. */
const INKS = rampsOf([
  ["#DCE9F8", "#8FB8E6", "#2F74BF", "#0B2F63", "#4C9BEF"],
  ["#FDEDC8", "#F9C553", "#E38A05", "#8F4700", "#F0A53C"],
  ["#E9E3FB", "#B8A5F0", "#6B4BD0", "#2A1768", "#8B6CF6"],
  ["#D6F2E8", "#7FD0B6", "#1C8A68", "#063F30", "#34C79A"],
  ["#FBE0E4", "#EFA0B0", "#C93F63", "#5C1230", "#F0637F"],
])

/** Seconds: a style change, and the pause before each of the first four. */
const STYLE_CHANGE = 1.05
const STYLE_AT = [0, 1.7, 2.8, 3.9]

/** One style of an icon as a plain picture, for where there is no dust. */
function pictureOf(mask: Uint8Array, shade: number) {
  const picture = document.createElement("canvas")
  picture.width = picture.height = MASK
  const pixels = new Uint8ClampedArray(MASK * MASK * 4).fill(shade)
  for (let i = 0; i < mask.length; i++) pixels[i * 4 + 3] = mask[i]
  picture
    .getContext("2d")!
    .putImageData(new ImageData(pixels, MASK, MASK), 0, 0)
  return picture
}

/** What is white in the dark, on paper. */
const INK_RGB = "23,23,23"
const INK = `rgb(${INK_RGB})`

/** A box with words in it: its middle, and half its width and height. */
type Quiet = [x: number, y: number, halfWidth: number, halfHeight: number]

/** The shader holds this many of them. */
const MAX_QUIET = 2

/** The shader holds this many stars. The longest icon dealt has 28. */
const MAX_STARS = 40

export function createSky({
  root,
  names,
  margins,
  words,
  onChange,
}: Options): Sky {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
  const coarse = matchMedia("(pointer: coarse)").matches
  /* Made here rather than rendered: a destroyed WebGL canvas cannot be used
     again, and React hands the same element back when it runs an effect twice. */
  const [dust, sky] = [0, 1].map(() => {
    const canvas = document.createElement("canvas")
    canvas.className = "absolute inset-0 size-full"
    canvas.setAttribute("aria-hidden", "true")
    return canvas
  })
  root.prepend(dust, sky)
  const context = sky.getContext("2d")!
  const painter = createDust(dust)

  // ---- size, all in CSS pixels
  let [width, height, density, unit, cx, cy] = [1, 1, 1, 1, 0, 0]
  let playable = true
  let paper = false
  let quiet: Quiet[] = []
  let backdrop: HTMLCanvasElement | null = null
  let twinkles: number[][] = []

  const measure = () => {
    width = Math.max(1, root.clientWidth)
    height = Math.max(1, root.clientHeight)
    density = Math.min(devicePixelRatio || 1, 2)
    const left = margins()
    const was = playable
    playable = left !== null
    if (playable !== was) tell()
    const { top, bottom } = left ?? { top: 0, bottom: 0 }
    const room = Math.max(1, height - top - bottom)
    unit = Math.min(width * 0.74, room * 0.94, 560) / 24
    cx = width / 2
    cy = top + room / 2
    sky.width = width * density
    sky.height = height * density
    painter?.resize(width, height, density)

    const box = root.getBoundingClientRect()
    quiet = words()
      .flatMap((element) => element?.getBoundingClientRect() ?? [])
      .filter((rect) => rect.width > 0)
      .slice(0, MAX_QUIET)
      .map((rect) => [
        rect.x - box.x + rect.width / 2,
        rect.y - box.y + rect.height / 2,
        rect.width / 2,
        rect.height / 2,
      ])
    // The sky drifts with the pointer, so a little more than the box itself.
    const written = (x: number, y: number) =>
      quiet.some(
        ([qx, qy, w, h]) =>
          Math.abs(x - qx) < w + 14 && Math.abs(y - qy) < h + 14
      )

    backdrop = document.createElement("canvas")
    backdrop.width = (width + 80) * density
    backdrop.height = (height + 80) * density
    const b = backdrop.getContext("2d")!
    b.scale(density, density)
    b.fillStyle = paper ? INK : "#fff"
    for (let i = 0; i < (width * height) / 1500; i++) {
      const size = Math.random() ** 6
      b.globalAlpha = 0.16 + 0.7 * size + 0.2 * Math.random() * (1 - size)
      const [x, y] = [
        Math.random() * (width + 80),
        Math.random() * (height + 80),
      ]
      if (written(x - 40, y - 40)) continue
      b.beginPath()
      b.arc(x, y, 0.4 + 1.1 * size, 0, TAU)
      b.fill()
    }
    twinkles = Array.from({ length: (width * height) / 24000 }, () => [
      Math.random() * width,
      Math.random() * height,
      0.45 + 0.55 * Math.random(),
      Math.random() * TAU,
      0.5 + Math.random() * 1.4,
    ]).filter(([x, y]) => !written(x, y))
  }

  // ---- the game
  let figure: Figure | null = null
  let upcoming: Promise<Figure> | null = null
  let dealt = -1
  let phase: SkyState["phase"] = "loading"
  let [bornAt, drawnAt, leftAt, styledAt] = [0, 0, 0, -9]
  let [styleFrom, styleTo, styleByHand] = [0, 0, false]
  let [light, lightTo, lightAt, lightX, lightY] = [0, 0, 1e9, 0, 0]
  let [last, byHand, gone] = [-1, 0, false]
  let glowLeft = 0
  let [filling, replay] = [false, false]
  let retry = 0
  let pictures: HTMLCanvasElement[] = []

  // Dealt shuffled, the first one too, so two visits are not the same visit.
  const deck = [...names]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }

  /** The next icon that loads. A name the set has dropped is passed over. */
  const deal = async (): Promise<Figure> => {
    for (let tries = 0; tries < deck.length; tries++) {
      dealt = (dealt + 1) % deck.length
      try {
        return await loadFigure(deck[dealt])
      } catch {
        if (tries > 4) break
      }
    }
    throw new Error("No icon would load")
  }

  const tell = () =>
    onChange({
      phase,
      name: figure?.name ?? null,
      style: styleTo,
      markup: figure?.markup[styleTo] ?? null,
      learned: byHand > 2,
      filling,
      playable,
    })

  const enter = async (next: Promise<Figure>) => {
    phase = "loading"
    let loaded: Figure
    try {
      loaded = await next
    } catch {
      // Offline, most likely. Asked again for as long as the page is open.
      if (!gone) retry = window.setTimeout(() => void enter(deal()), 3000)
      return
    }
    if (!gone) begin(loaded)
  }

  const picture = () => {
    if (painter || !figure) return
    pictures = figure.masks.map((mask) => pictureOf(mask, paper ? 23 : 255))
  }

  const begin = (loaded: Figure) => {
    const same = loaded === figure
    figure = loaded
    for (const star of loaded.stars) star.litAt = 0
    for (const line of loaded.lines) line.drawnAt = 0
    if (!same) {
      painter?.hold(loaded)
      picture()
    }
    filling = false
    ;[light, lightAt, last] = [lightTo, 1e9, -1]
    ;[styleFrom, styleTo, styledAt, styleByHand] = [0, 0, -9, false]
    ghost.star = -1
    bornAt = now()
    phase = "joining"
    tell()
  }

  const join = (index: number, t: number) => {
    if (!figure || figure.stars[index].litAt) return
    figure.stars[index].litAt = t
    for (const line of figure.lines) {
      if (line.from !== index && line.to !== index) continue
      if (!figure.stars[line.from].litAt || !figure.stars[line.to].litAt) {
        continue
      }
      line.drawnAt = t
      line.flipped = line.to !== index
    }
    last = index
    if (pointer.real && ++byHand === 3) tell()
    if (figure.stars.every((star) => star.litAt)) {
      phase = "drawn"
      drawnAt = t
      lightX = cx + figure.stars[index].x * unit
      lightY = cy + figure.stars[index].y * unit
      lightAt = t + 0.1
      lightTo = (light + 1) % LIGHTS.length
      upcoming ??= deal()
      // Left on its own until it is wanted, so a miss is not reported as one.
      upcoming.catch(() => {})
      // Asked for, so it waits to be looked at like one drawn by hand.
      if (filling) Object.assign(pointer, { real: true, here: false })
      filling = false
      tell()
    }
  }

  /** The dust shines as it lands. A style change moves the landing, so what is
      left of the last one fades from there, or it goes out in a single frame. */
  const glowAt = (t: number) =>
    Math.max(
      Math.exp(-Math.abs(t - Math.max(styledAt + 0.95, drawnAt + 1)) * 3.2),
      glowLeft * Math.exp((styledAt - t) * 3.2)
    )

  const changeStyle = (style: number, t: number) => {
    if (style === styleTo) return
    glowLeft = glowAt(t)
    // Caught mid-change, the dust leaves from whichever style it is nearer.
    if (t - styledAt >= STYLE_CHANGE / 2) styleFrom = styleTo
    styleTo = style
    styledAt = t
    tell()
  }

  const leave = (again = false) => {
    if (phase !== "drawn" || !figure) return
    phase = "leaving"
    replay = again
    leftAt = now()
    tell()
  }

  const nextUp = () => {
    if (!figure) return -1
    for (const { from, to } of figure.lines) {
      if (!figure.stars[from].litAt) return from
      if (!figure.stars[to].litAt) return to
    }
    return figure.stars.findIndex((star) => !star.litAt)
  }

  // ---- the pointer, or the comet that stands in for one
  const pointer = {
    x: -999,
    y: -999,
    // Eased after the pointer, so the dust has something with weight to part for.
    softX: 0,
    softY: 0,
    speedX: 0,
    speedY: 0,
    strength: 0,
    here: false,
    down: false,
    real: false,
    movedAt: -9,
  }
  const ghost = { star: -1, x: 0, y: 0, fromX: 0, fromY: 0, at: 0, takes: 1 }
  const trail: [number, number, number][] = []

  /** Every star the pointer passed since its last event, however fast it went. */
  const sweep = (x0: number, y0: number, x1: number, y1: number) => {
    const t = now()
    if (!figure || !playable || phase !== "joining" || t - bornAt < 0.35) {
      return
    }
    const reach = Math.max(coarse ? 32 : 24, unit * 0.95)
    const [dx, dy] = [x1 - x0, y1 - y0]
    const length = dx * dx + dy * dy
    figure.stars.forEach((star, index) => {
      if (star.litAt) return
      const [x, y] = [cx + star.x * unit, cy + star.y * unit]
      const k = length ? clamp(((x - x0) * dx + (y - y0) * dy) / length) : 0
      if (Math.hypot(x0 + dx * k - x, y0 + dy * k - y) < reach) join(index, t)
    })
  }

  const moveTo = (event: PointerEvent, jump: boolean) => {
    // The comet has been asked to finish, and it is the pointer until it has.
    if (filling) return
    const box = root.getBoundingClientRect()
    const [x, y] = [event.clientX - box.left, event.clientY - box.top]
    const fresh = jump || !pointer.real || !pointer.here
    const [x0, y0] = fresh ? [x, y] : [pointer.x, pointer.y]
    Object.assign(pointer, { x, y, here: true, real: true, movedAt: now() })
    sweep(x0, y0, x, y)
  }

  const listeners = new AbortController()
  const on = { signal: listeners.signal }
  root.addEventListener(
    "pointermove",
    (event) => {
      // A finger that is not down is not pointing at anything.
      if (event.pointerType === "touch" && !pointer.down) return
      const all = event.getCoalescedEvents?.() ?? []
      for (const step of all.length ? all : [event]) moveTo(step, false)
    },
    on
  )
  root.addEventListener(
    "pointerdown",
    (event) => {
      pointer.down = true
      moveTo(event, true)
    },
    on
  )
  for (const type of ["pointerup", "pointercancel"] as const) {
    window.addEventListener(
      type,
      (event) => {
        pointer.down = false
        if (event.pointerType === "touch") pointer.here = false
      },
      on
    )
  }
  root.addEventListener("pointerleave", () => (pointer.here = false), on)

  /** Nobody playing, or asked to finish: a comet joins the stars. */
  const haunt = (t: number) => {
    if ((calm && !filling) || !playable) return
    const idle = t - pointer.movedAt
    if (
      phase === "joining" &&
      figure &&
      (filling || (idle > (pointer.real ? 7 : 2.4) && t - bornAt > 1.6))
    ) {
      if (pointer.real) {
        pointer.real = false
        ghost.star = -1
      }
      if (ghost.star < 0 || figure.stars[ghost.star].litAt) {
        const star = nextUp()
        if (star < 0) return
        if (ghost.star < 0) {
          // Out of the button that was pressed, or in from the side.
          const pressed = filling && pointer.x >= 0
          ghost.x = pressed ? pointer.x : cx - unit * 15
          ghost.y = pressed ? pointer.y : cy + unit * 9
        }
        const far = Math.hypot(
          cx + figure.stars[star].x * unit - ghost.x,
          cy + figure.stars[star].y * unit - ghost.y
        )
        Object.assign(ghost, {
          star,
          fromX: ghost.x,
          fromY: ghost.y,
          at: t,
          takes: filling
            ? clamp(far / (unit * 60), 0.07, 0.3)
            : clamp(far / (unit * 26), 0.2, 0.75),
        })
      }
      const star = figure.stars[ghost.star]
      const f = clamp((t - ghost.at) / ghost.takes)
      const e = ease(0, 1, f)
      const bow = Math.sin(Math.PI * f) * 0.12
      const [dx, dy] = [
        cx + star.x * unit - ghost.fromX,
        cy + star.y * unit - ghost.fromY,
      ]
      ghost.x = ghost.fromX + dx * e - dy * bow
      ghost.y = ghost.fromY + dy * e + dx * bow
      // With reduced motion the stars join one by one and nothing flies.
      if (!calm) Object.assign(pointer, { x: ghost.x, y: ghost.y, here: true })
      if (f >= 1) join(ghost.star, t)
    } else if (phase === "drawn" && !pointer.real) {
      pointer.here = false
      if (t - drawnAt > 6.5 && idle > 6) leave()
    }
  }

  // ---- what is drawn over the dust
  /* A star: white with a wide halo, or ink with hardly any, since a dark halo is
     a smudge and not a glow. */
  const [bright, inked] = [
    { rgb: "255,255,255", alphas: [1, 0.95, 0.5, 0.16, 0.045, 0] },
    { rgb: INK_RGB, alphas: [1, 0.95, 0.3, 0.03, 0, 0] },
  ].map(({ rgb, alphas }) => {
    const sprite = document.createElement("canvas")
    sprite.width = sprite.height = 96
    const g = sprite.getContext("2d")!
    const fade = g.createRadialGradient(48, 48, 0, 48, 48, 48)
    for (const [i, at] of [0, 0.1, 0.17, 0.32, 0.6, 1].entries()) {
      fade.addColorStop(at, `rgba(${rgb},${alphas[i]})`)
    }
    g.fillStyle = fade
    g.fillRect(0, 0, 96, 96)
    return sprite
  })

  const spot = (x: number, y: number, radius: number, alpha: number) => {
    if (alpha <= 0.004 || radius <= 0) return
    const size = radius * 7.5
    context.globalAlpha = clamp(alpha)
    context.drawImage(
      paper ? inked : bright,
      x - size,
      y - size,
      size * 2,
      size * 2
    )
  }

  /** Part of a line: straight between its stars at 0, its real curve at 1. */
  const trace = (
    { curve, flipped }: Figure["lines"][number],
    upTo: number,
    bend: number
  ) => {
    const steps = curve.length / 2 - 1
    const [x0, y0, x1, y1] = [
      curve[0],
      curve[1],
      curve[steps * 2],
      curve[steps * 2 + 1],
    ]
    context.beginPath()
    const count = Math.max(1, Math.ceil(steps * upTo))
    for (let i = 0; i <= count; i++) {
      const f = Math.min(upTo, i / steps)
      const k = flipped ? 1 - f : f
      const at = Math.min(steps - 1, Math.floor(k * steps))
      const part = k * steps - at
      const x = curve[at * 2] + (curve[at * 2 + 2] - curve[at * 2]) * part
      const y =
        curve[at * 2 + 1] + (curve[at * 2 + 3] - curve[at * 2 + 1]) * part
      const [sx, sy] = [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k]
      context[i ? "lineTo" : "moveTo"](
        cx + (sx + (x - sx) * bend) * unit,
        cy + (sy + (y - sy) * bend) * unit
      )
    }
  }

  /** What the dust would be showing, where there is none. */
  const drawPlain = (t: number) => {
    if (phase !== "drawn" && phase !== "leaving") return
    const shown =
      ease(0.45, 1.15, t - drawnAt) *
      (phase === "leaving" ? 1 - ease(0, 0.6, t - leftAt) : 1)
    const turned = ease(0, 0.4, t - styledAt)
    const size = unit * 24
    for (const [style, alpha] of [
      [styleFrom, 1 - turned],
      [styleTo, turned],
    ]) {
      context.globalAlpha = shown * alpha
      context.drawImage(
        pictures[style],
        cx - size / 2,
        cy - size / 2,
        size,
        size
      )
    }
  }

  const drawFigure = (t: number) => {
    if (!figure || (phase !== "joining" && phase !== "drawn")) return
    const since = phase === "drawn" ? t - drawnAt : -1
    const bend = ease(0.1, 0.6, since)
    const fade = 1 - ease(0.45, 1.15, since)
    if (fade <= 0) return

    for (const line of figure.lines) {
      if (!line.drawnAt) continue
      trace(line, ease(0, 1, (t - line.drawnAt) / 0.32), bend)
      for (const [w, alpha] of [
        [unit * 0.75, 0.07],
        [unit * 0.34, 0.14],
        [Math.max(1.6, unit * 0.085), 0.95],
      ]) {
        context.lineWidth = w
        context.globalAlpha = alpha * fade
        context.stroke()
      }
    }

    // A thread from the last star to the pointer, while it has a line to give.
    if (
      phase === "joining" &&
      last >= 0 &&
      pointer.strength > 0.05 &&
      figure.lines.some(
        (line) => !line.drawnAt && (line.from === last || line.to === last)
      )
    ) {
      const x = cx + figure.stars[last].x * unit
      const y = cy + figure.stars[last].y * unit
      const far = Math.hypot(pointer.x - x, pointer.y - y)
      context.globalAlpha =
        0.42 * pointer.strength * (1 - ease(unit * 9, unit * 20, far))
      context.lineWidth = 1.4
      context.beginPath()
      context.moveTo(x, y)
      context.lineTo(pointer.x, pointer.y)
      context.stroke()
    }

    const hinted = nextUp()
    figure.stars.forEach((star, index) => {
      const [x, y] = [cx + star.x * unit, cy + star.y * unit]
      const born = ease(0, 0.5, t - bornAt - index * 0.035)
      const near =
        pointer.strength *
        Math.exp(
          -((pointer.x - x) ** 2 + (pointer.y - y) ** 2) / (unit * unit * 9)
        )
      const beat = 0.5 + 0.5 * Math.sin(t * 2.4 + index * 1.9)
      const pop = star.litAt ? Math.exp((star.litAt - t) * 5) : 0
      spot(
        x,
        y,
        (star.litAt ? 3.3 : 2.5 + 0.5 * beat + 1.5 * near) * born + 4.5 * pop,
        (star.litAt ? 1 : 0.62 + 0.2 * beat + 0.3 * near) * born * fade
      )
      if (star.litAt && pop <= 0.02) return
      context.globalAlpha = star.litAt
        ? pop * 0.8 * fade
        : clamp(
            born *
              (0.16 + 0.14 * beat + 0.35 * near + (index === hinted ? 0.16 : 0))
          )
      context.lineWidth = star.litAt ? 1.5 : 1
      context.beginPath()
      context.arc(
        x,
        y,
        star.litAt ? 9 + 30 * (1 - pop) : 8 + 2.5 * beat + 3 * near,
        0,
        TAU
      )
      context.stroke()
    })
  }

  const drawComet = () => {
    trail.push([pointer.x, pointer.y, pointer.strength])
    if (trail.length > 18) trail.shift()
    if (phase === "drawn" || pointer.strength <= 0.02) return
    for (let i = 0; i < trail.length - 1; i++) {
      const [x, y, strength] = trail[i]
      const [dx, dy] = [trail[i + 1][0] - x, trail[i + 1][1] - y]
      const far = Math.hypot(dx, dy)
      if (strength < 0.05 || far > width * 0.4) continue
      const f = i / 18
      const steps = Math.max(1, Math.ceil(far / 3))
      for (let j = 0; j < steps; j++) {
        spot(
          x + (dx * j) / steps,
          y + (dy * j) / steps,
          0.6 + 2 * f,
          0.34 * f * f * strength
        )
      }
    }
    spot(pointer.x, pointer.y, 4.4, pointer.strength)
  }

  const draw = (t: number) => {
    context.setTransform(density, 0, 0, density, 0, 0)
    context.globalAlpha = 1
    context.clearRect(0, 0, width, height)
    context.strokeStyle = paper ? INK : "#fff"
    context.lineCap = context.lineJoin = "round"
    const shiftX = pointer.strength * (pointer.softX - cx) * -0.012
    const shiftY = pointer.strength * (pointer.softY - cy) * -0.012
    if (backdrop) {
      context.drawImage(
        backdrop,
        shiftX - 40,
        shiftY - 40,
        width + 80,
        height + 80
      )
    }
    for (const [x, y, size, turn, rate] of twinkles) {
      spot(
        x + shiftX * 1.6,
        y + shiftY * 1.6,
        size,
        0.28 + 0.28 * Math.sin(t * rate + turn)
      )
    }
    if (playable && !painter) drawPlain(t)
    if (playable) drawFigure(t)
    drawComet()
  }

  // ---- the clock
  let [frame, before] = [0, 0]
  const tick = () => {
    frame = requestAnimationFrame(tick)
    const t = now()
    const step = clamp(t - before, 0.001, 0.05)
    if (before) painter?.pace(t - before)
    before = t

    haunt(t)
    const { here } = pointer
    pointer.strength +=
      (Number(here) - pointer.strength) * (1 - Math.exp(-step * 9))
    const follow = 1 - Math.exp(-step * 14)
    const [x0, y0] = [pointer.softX, pointer.softY]
    if (here) {
      // Arriving, it starts where it is rather than sweeping in from the corner.
      const k = pointer.strength < 0.2 ? 1 : follow
      pointer.softX += (pointer.x - pointer.softX) * k
      pointer.softY += (pointer.y - pointer.softY) * k
    }
    pointer.speedX += ((pointer.softX - x0) / step - pointer.speedX) * follow
    pointer.speedY += ((pointer.softY - y0) / step - pointer.speedY) * follow

    if (phase === "drawn" && !styleByHand) {
      const due = STYLE_AT.filter((at) => t - drawnAt > at).length - 1
      if (due > styleTo) changeStyle(due, t)
    }
    painter?.paint({
      t: t * (calm ? 0.2 : 1),
      calm,
      width,
      height,
      unit,
      cx,
      cy,
      pointer,
      lit:
        figure?.stars.map(({ litAt }) =>
          litAt ? clamp((t - litAt - 0.12) / 1.2) : 0
        ) ?? [],
      held: playable && figure !== null && phase !== "loading",
      settled:
        phase === "drawn" || phase === "leaving"
          ? clamp((t - drawnAt - 0.15) / 1.1)
          : 0,
      released: phase === "leaving" ? clamp((t - leftAt) / 1.15) : 0,
      styleFrom,
      styleTo,
      styled: clamp((t - styledAt) / STYLE_CHANGE),
      flash: glowAt(t),
      paper,
      quiet,
      light: (paper ? INKS : LIGHTS)[light],
      lightTo: (paper ? INKS : LIGHTS)[lightTo],
      lightX,
      lightY,
      lightWave: light === lightTo ? -1e4 : (t - lightAt) * 1500 - 60,
    })
    draw(t)

    // Last, so the dust is never a frame without an icon to belong to.
    if (phase !== "leaving" || t - leftAt < 1.2) return
    if (replay && figure) begin(figure)
    else if (upcoming) {
      const next = upcoming
      upcoming = null
      void enter(next)
    }
  }

  measure()
  const resized = new ResizeObserver(measure)
  resized.observe(root)
  for (const element of words()) if (element) resized.observe(element)
  void enter(deal())
  frame = requestAnimationFrame(tick)

  return {
    next: () => {
      pointer.movedAt = now()
      leave()
    },
    again: () => {
      pointer.movedAt = now()
      leave(true)
    },
    fill: () => {
      if (!playable || phase !== "joining" || filling) return
      filling = true
      if (pointer.real) ghost.star = -1
      Object.assign(pointer, { movedAt: now(), real: false })
      tell()
    },
    setPaper: (next) => {
      if (next === paper) return
      paper = next
      measure()
      picture()
    },
    setStyle: (style) => {
      pointer.movedAt = now()
      styleByHand = true
      if (phase === "drawn") changeStyle(style, now())
    },
    joinNext: () => {
      Object.assign(pointer, { movedAt: now(), real: true })
      if (playable && phase === "joining") join(nextUp(), now())
    },
    destroy: () => {
      gone = true
      window.clearTimeout(retry)
      cancelAnimationFrame(frame)
      listeners.abort()
      resized.disconnect()
      painter?.destroy()
      dust.remove()
      sky.remove()
    },
  }
}

// ---- the dust

type Scene = {
  t: number
  calm: boolean
  width: number
  height: number
  unit: number
  cx: number
  cy: number
  pointer: {
    softX: number
    softY: number
    speedX: number
    speedY: number
    strength: number
  }
  /** Per star, how far its dust has come in, 0 to 1. */
  lit: number[]
  held: boolean
  settled: number
  released: number
  styleFrom: number
  styleTo: number
  styled: number
  flash: number
  paper: boolean
  quiet: Quiet[]
  light: Float32Array
  lightTo: Float32Array
  lightX: number
  lightY: number
  lightWave: number
}

type Program = {
  program: WebGLProgram
  at: Record<string, WebGLUniformLocation | null>
}
type Target = {
  texture: WebGLTexture
  buffer: WebGLFramebuffer
  width: number
  height: number
}

/** The folding field: one period of it along the sheet, in grid steps. */
const FIELD = { width: 200, height: 152, step: 10 }

/** Two-dimensional gradient noise whose x repeats every `period` cells. */
function fieldOf() {
  const { width, height, step } = FIELD
  const period = width * step
  const order = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const slopes = order.map(() => {
    const turn = Math.random() * TAU
    return [Math.cos(turn), Math.sin(turn)]
  })
  const curve = (v: number) => v * v * v * (v * (v * 6 - 15) + 10)
  const noise = (x: number, y: number, repeat: number) => {
    const [x0, y0] = [Math.floor(x), Math.floor(y)]
    const [fx, fy] = [x - x0, y - y0]
    const corner = (i: number, j: number) => {
      const column = (((x0 + i) % repeat) + repeat) % repeat
      const [gx, gy] = slopes[order[(order[column & 255] + y0 + j) & 255]]
      return gx * (fx - i) + gy * (fy - j)
    }
    const [a, b, c, d] = [
      corner(0, 0),
      corner(1, 0),
      corner(0, 1),
      corner(1, 1),
    ]
    const [u, v] = [curve(fx), curve(fy)]
    return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 1.5
  }
  const height3 = (seed: number) => (a: number, b: number) =>
    1.5 * noise((a / period) * 2, b / 470 + seed, 2) +
    0.36 * noise((a / period) * 4, b / 280 + seed + 30, 4) +
    0.03 * noise((a / period) * 11, b / 120 + seed + 60, 11)

  /* What moves a grain is the slope of the field, not its height, and that is
     what folds the sheet. Three fields, so two can turn against the first and
     the folds never sit still. */
  const slopeOf = (
    f: (a: number, b: number) => number,
    a: number,
    b: number
  ) => [
    ((f(a + 3, b) - f(a - 3, b)) / 6) * 1000,
    ((f(a, b + 3) - f(a, b - 3)) / 6) * 1000,
  ]
  const [one, two, three] = [height3(4.3), height3(91.7), height3(43.2)]
  const first = new Float32Array(width * height * 4)
  const second = new Float32Array(width * height * 4)
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      const [a, b] = [(i + 0.5) * step, (j + 0.5 - height / 2) * step]
      const k = (j * width + i) * 4
      first.set([...slopeOf(one, a, b), ...slopeOf(two, a, b)], k)
      second.set(slopeOf(three, a, b), k)
    }
  }
  return [first, second]
}

const gauss = () =>
  Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random())

/** The WebGL half, or null where the browser cannot add light up in floats. */
function createDust(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  })
  if (
    !gl ||
    !(
      gl.getExtension("EXT_color_buffer_float") ||
      gl.getExtension("EXT_color_buffer_half_float")
    )
  ) {
    return null
  }

  const small = Math.min(innerWidth, innerHeight) < 600
  const grains = small ? 80_000 : 180_000
  const veilGrains = small ? 110_000 : 260_000

  const build = (
    vertex: string,
    fragment: string,
    attributes: string[] = []
  ) => {
    const program = gl.createProgram()
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(
        shader,
        `#version 300 es\nprecision highp float;\n${source}`
      )
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    attributes.forEach((name, i) => gl.bindAttribLocation(program, i, name))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
    const at: Program["at"] = {}
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(program, i)!.name.replace("[0]", "")
      at[name] = gl.getUniformLocation(program, name)
    }
    return { program, at }
  }

  const veil = build(VEIL_VERTEX, VEIL_FRAGMENT, ["aV"])
  const icon = build(ICON_VERTEX, ICON_FRAGMENT, [
    "aHome",
    "aVal",
    "aStar",
    "aR",
  ])
  const shrink = build(SCREEN_VERTEX, SHRINK_FRAGMENT)
  const blur = build(SCREEN_VERTEX, BLUR_FRAGMENT)
  const develop = build(SCREEN_VERTEX, DEVELOP_FRAGMENT)
  if (!veil || !icon || !shrink || !blur || !develop) return null

  const texture = (wrapS: number, wrapT: number) => {
    const made = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, made)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT)
    return made
  }
  const fields = fieldOf().map((data) => {
    const made = texture(gl.REPEAT, gl.MIRRORED_REPEAT)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA16F,
      FIELD.width,
      FIELD.height,
      0,
      gl.RGBA,
      gl.FLOAT,
      data
    )
    return made
  })

  const attribute = (
    index: number,
    size: number,
    type: number,
    data: BufferSource | number
  ) => {
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    // Two calls for one line, because the overloads do not take a union.
    if (typeof data === "number") {
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
    } else {
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    }
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, size, type, index === 1, 0, 0)
    return buffer
  }

  const sheet = new Float32Array(veilGrains * 3)
  for (let i = 0; i < veilGrains; i++) {
    const along = Math.random()
    sheet[i * 3] = along
    sheet[i * 3 + 1] = gauss() * (170 + 60 * Math.sin(TAU * along + 1))
    sheet[i * 3 + 2] = Math.exp(gauss() * 0.62)
  }
  const veilArray = gl.createVertexArray()
  gl.bindVertexArray(veilArray)
  attribute(0, 3, gl.FLOAT, sheet)

  const iconArray = gl.createVertexArray()
  gl.bindVertexArray(iconArray)
  const homes = attribute(0, 2, gl.FLOAT, grains * 8)
  const values = attribute(1, 4, gl.UNSIGNED_BYTE, grains * 4)
  const owners = attribute(2, 1, gl.UNSIGNED_BYTE, grains)
  attribute(
    3,
    4,
    gl.FLOAT,
    new Float32Array(grains * 4).map(() => Math.random())
  )
  gl.bindVertexArray(null)

  const targets: Record<string, Target> = {}
  const target = (name: string, width: number, height: number) => {
    const old = targets[name]
    if (old) {
      gl.deleteTexture(old.texture)
      gl.deleteFramebuffer(old.buffer)
    }
    const made = texture(gl.CLAMP_TO_EDGE, gl.CLAMP_TO_EDGE)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA16F,
      width,
      height,
      0,
      gl.RGBA,
      gl.HALF_FLOAT,
      null
    )
    const buffer = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer)
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      made,
      0
    )
    targets[name] = { texture: made, buffer, width, height }
  }

  let density = 1
  let area = 1
  let quality = 1
  let paces: number[] = []

  const bind = ({ program, at }: Program) => {
    gl.useProgram(program)
    return at
  }
  const sample = (
    slot: number,
    from: WebGLTexture,
    to: WebGLUniformLocation | null
  ) => {
    gl.activeTexture(gl.TEXTURE0 + slot)
    gl.bindTexture(gl.TEXTURE_2D, from)
    gl.uniform1i(to, slot)
  }
  const drawTo = (to: Target | null) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to?.buffer ?? null)
    gl.viewport(0, 0, to?.width ?? canvas.width, to?.height ?? canvas.height)
  }
  const pass = (
    program: Program,
    from: Target,
    to: Target,
    dx: number,
    dy: number
  ) => {
    drawTo(to)
    const at = bind(program)
    sample(0, from.texture, at.uA)
    gl.uniform2f(at.uD, dx, dy)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  return {
    resize(width: number, height: number, ratio: number) {
      // Capped in pixels, so a 5K window is not asked for a 5K sky.
      density = Math.min(ratio, Math.sqrt(4.6e6 / (width * height)))
      const w = (canvas.width = Math.max(16, Math.round(width * density)))
      const h = (canvas.height = Math.max(16, Math.round(height * density)))
      target("full", w, h)
      for (const name of ["near", "nearB"]) target(name, w >> 2, h >> 2)
      for (const name of ["far", "farB"]) target(name, w >> 4, h >> 4)
    },

    /** Deals every grain a place in the new icon, at random inside its ink. */
    hold({ masks, stars }: Figure) {
      const home = new Float32Array(grains * 2)
      const value = new Uint8Array(grains * 4)
      const owner = new Uint8Array(grains)
      let [found, tries] = [0, 0]
      while (found < grains && tries < grains * 200) {
        tries++
        const [x, y] = [Math.random() * MASK, Math.random() * MASK]
        const k = Math.floor(y) * MASK + Math.floor(x)
        if (masks.every((mask) => mask[k] < 40)) continue
        const [px, py] = [(x / MASK) * 24 - 12, (y / MASK) * 24 - 12]
        home[found * 2] = px
        home[found * 2 + 1] = py
        for (let i = 0; i < 4; i++) value[found * 4 + i] = masks[i][k]
        let nearest = Infinity
        stars.forEach((star, i) => {
          const far = (star.x - px) ** 2 + (star.y - py) ** 2
          if (far < nearest && i < MAX_STARS) {
            nearest = far
            owner[found] = i
          }
        })
        found++
      }
      area = (576 * found) / tries
      for (const [buffer, data] of [
        [homes, home],
        [values, value],
        [owners, owner],
      ] as const) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data)
      }
    },

    /** Sheds grains on a machine that cannot keep up, and never takes them back. */
    pace(step: number) {
      if (step > 0.2 || document.hidden) return
      paces.push(step)
      if (paces.length < 50) return
      paces.sort((a, b) => a - b)
      if (paces[25] > 0.022 && quality > 0.3) quality *= 0.75
      paces = []
    },

    paint(scene: Scene) {
      const { full, near, nearB, far, farB } = targets
      const { pointer, t } = scene
      const [w, h] = [canvas.width, canvas.height]
      const scale = Math.max(scene.height / 1350, scene.width / 1750) * density
      const unit = scene.unit * density
      const size = Math.max(1, Math.round(density * (small ? 1.15 : 1)))
      const [x, y] = [scene.cx * density, scene.cy * density]
      const [px, py] = [pointer.softX * density, pointer.softY * density]

      drawTo(full)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)

      let at = bind(veil)
      let count = Math.floor(veilGrains * quality)
      sample(0, fields[0], at.uF)
      sample(1, fields[1], at.uG)
      gl.uniform4f(
        at.uT,
        0.5 * Math.cos(t * 0.2),
        0.5 * Math.sin(t * 0.2),
        t * 7,
        0
      )
      gl.uniform2f(at.uRes, w, h)
      gl.uniform2f(at.uCtr, w / 2, y)
      gl.uniform2f(at.uCur, px, py)
      gl.uniform1f(at.uS, scale)
      gl.uniform1f(at.uPt, size)
      gl.uniform1f(at.uOn, pointer.strength)
      gl.uniform1f(at.uWt, (2.6e6 * scale * scale) / (count * size * size))
      gl.bindVertexArray(veilArray)
      gl.drawArrays(gl.POINTS, 0, count)

      if (scene.held) {
        at = bind(icon)
        count = Math.floor(grains * quality)
        const lit = new Float32Array(MAX_STARS)
        lit.set(scene.lit.slice(0, MAX_STARS))
        const speed = (v: number) => clamp((v / scene.unit) * 0.06, -2, 2)
        sample(0, fields[0], at.uF)
        gl.uniform1fv(at.uLit, lit)
        gl.uniform4f(
          at.uSt,
          scene.styleFrom,
          scene.styleTo,
          scene.styled,
          scene.flash
        )
        gl.uniform4f(at.uP, scene.settled, scene.released, 0, 0)
        gl.uniform2f(at.uRes, w, h)
        gl.uniform2f(at.uCtr, x, y)
        gl.uniform2f(
          at.uCur,
          (pointer.softX - scene.cx) / scene.unit,
          (pointer.softY - scene.cy) / scene.unit
        )
        gl.uniform2f(at.uVel, speed(pointer.speedX), speed(pointer.speedY))
        gl.uniform2f(
          at.uArea,
          Math.min((scene.width / scene.unit) * 0.92, 58),
          Math.min((scene.height / scene.unit) * 0.8, 34)
        )
        gl.uniform1f(at.uK, unit)
        gl.uniform1f(at.uPt, size)
        gl.uniform1f(at.uOn, pointer.strength)
        gl.uniform1f(at.uTime, t)
        gl.uniform1f(at.uCalm, scene.calm ? 0 : 1)
        gl.uniform1f(at.uWt, (area * unit * unit * 5.4) / (count * size * size))
        gl.bindVertexArray(iconArray)
        gl.drawArrays(gl.POINTS, 0, count)
      }

      gl.disable(gl.BLEND)
      gl.bindVertexArray(null)
      pass(shrink, full, near, 1 / full.width, 1 / full.height)
      pass(blur, near, nearB, 0.8 / near.width, 0)
      pass(blur, nearB, near, 0, 0.8 / near.height)
      pass(shrink, near, far, 1 / near.width, 1 / near.height)
      pass(blur, far, farB, 1 / far.width, 0)
      pass(blur, farB, far, 0, 1 / far.height)

      drawTo(null)
      at = bind(develop)
      sample(0, full.texture, at.uA)
      sample(1, near.texture, at.uB)
      sample(2, far.texture, at.uC)
      gl.uniform3fv(at.uR0, scene.light)
      gl.uniform3fv(at.uR1, scene.lightTo)
      gl.uniform2f(at.uRes, w, h)
      gl.uniform2f(at.uCtr, x, y)
      gl.uniform2f(at.uCur, px, py)
      gl.uniform2f(at.uWv, scene.lightX * density, scene.lightY * density)
      gl.uniform1f(at.uWave, scene.lightWave)
      gl.uniform1f(at.uS, scale)
      gl.uniform1f(at.uQuiet, 0.95)
      gl.uniform1f(at.uPaper, scene.paper ? 1 : 0)
      const boxes = new Float32Array(MAX_QUIET * 4)
      for (let i = 0; i < MAX_QUIET; i++) {
        // One that is not there sits far off, at a size that can be divided by.
        const box = scene.quiet[i] ?? [-1e5, -1e5, 1, 1]
        boxes.set(
          box.map((v) => v * density),
          i * 4
        )
      }
      gl.uniform4fv(at.uWords, boxes)
      gl.uniform1f(at.uOn, pointer.strength)
      gl.uniform1f(at.uSpark, scene.settled ? scene.flash : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },

    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
  }
}
