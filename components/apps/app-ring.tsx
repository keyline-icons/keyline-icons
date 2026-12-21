"use client"

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react"
import Link from "next/link"

import { useSectionJump } from "@/hooks/use-section-jump"
import { cn } from "@/lib/utils"

/*
  All in icons' widths, so one set of numbers serves every screen size. The
  icons stand out from an axle like the cards of a desk card index: `INNER` and
  `OUTER` are where each starts and ends, `THICK` is the slab's own edge.
*/
const INNER = 0.8
const OUTER = 1.8
const THICK = 0.1
/** Half the room an icon takes once it has turned to face the reader. */
const FACING = 0.61
const GROWN = 0.12

/** Icons passing the middle in a second. */
const SPEED = 0.75

/** Where the wheel stands before anything moves: a gap, not an edge. */
const START = 0.5

type Pose = {
  x: number
  width: number
  edge: number
  /** Which side its edge shows on. */
  side: 1 | -1
  depth: number
  grown: number
  seen: number
}

/**
 * Where every icon is, seen from straight ahead and flat, the way the slabs
 * would be photographed from far away.
 *
 * Only the near half of the wheel ever shows. `step` spreads the icons over a
 * little more than that half, so each one slips behind its neighbour at the
 * end before it returns on the other side, and nobody sees it leave.
 */
function poses(turn: number, open: readonly number[]): Pose[] {
  const n = open.length
  const step = ((190 / n) * Math.PI) / 180
  const all = open.map((_, k) => {
    let at = (((k - turn) % n) + n) % n
    if (at >= n / 2) at -= n
    const sin = Math.sin(at * step)
    const cos = Math.abs(Math.cos(at * step))
    const side = sin < 0 ? -1 : 1
    const wide = Math.abs(sin) * (OUTER - INNER) + THICK * cos
    const x = (sin * (OUTER + INNER)) / 2
    return {
      at,
      side: side as 1 | -1,
      x,
      width: Math.abs(sin) * (OUTER - INNER),
      edge: THICK * cos,
      depth: Math.cos(at * step),
      low: x - wide / 2,
      high: x + wide / 2,
      seen: Math.min(1, Math.max(0, (Math.cos(at * step) + 0.16) / 0.08)),
      grown: 0,
    }
  })

  // Across the wheel, and where the part of each that shows begins and ends.
  const across = [...all].sort((a, b) => a.at - b.at)
  const ends = across.map((one, i) => {
    const next = across[i + 1]
    if (!next) return one.high
    if (one.at >= 0) return one.high
    if (next.at < 0) return next.low
    return (one.high + next.low) / 2
  })
  const moved = across.map((one) => one.x)
  across.forEach((one, i) => {
    const amount = open[all.indexOf(one)]!
    if (!amount) return
    const from = i ? ends[i - 1]! : one.low
    const middle = (from + ends[i]!) / 2
    const push = amount * Math.max(0, FACING - (ends[i]! - from) / 2)
    across.forEach((_, j) => {
      if (j !== i) moved[j]! += Math.sign(j - i) * push
    })
    moved[i]! += amount * (middle - one.x)
    one.width += amount * (1 - one.width)
    one.edge *= 1 - amount
    one.grown = amount
  })
  across.forEach((one, i) => (one.x = moved[i]!))
  return all
}

/** The styles of one icon's parts. Rounded, so server and browser agree. */
function dress(pose: Pose) {
  const { x, width, edge, side, depth, grown, seen } = pose
  const size = 1 + GROWN * grown
  const move = (at: number, wide: number) =>
    `translateX(${(at * 100).toFixed(2)}%) scale(${(wide * size).toFixed(4)}, ${size.toFixed(4)})`
  return {
    order: String(Math.round((depth + 1) * 100)),
    seen: seen.toFixed(2),
    slab: move(x, width + edge),
    face: move(x - (side * edge) / 2, width),
    // Lit from the reader's side: the more it faces, the brighter it is.
    shade: (0.3 * (1 - Math.min(1, width))).toFixed(3),
    name: `translateX(${(x * 100).toFixed(2)}%)`,
    named: Math.max(0, grown * 2 - 1).toFixed(2),
  }
}

/**
 * Every app as a slab on a slowly turning wheel, after Andreas Storm's idea for
 * a screen saver (his ask, 21 Dec 2026, in place of the Dock that stood here).
 * The wheel stops for the pointer, and the icon under it turns to face the
 * reader and says its name. It can be spun by hand, which on a phone is the
 * way to reach the ones round the back.
 *
 * Each links to its screen. On the page itself a click travels there with
 * `useSectionJump`; anywhere else the link opens the page at it.
 *
 * Drawn flat, two layers an icon and transforms alone, rather than in CSS's
 * own 3D: that takes a layer for every sliver of a slab's edge.
 */
export function AppRing({
  links,
  className,
}: {
  links: readonly {
    slug: string
    name: string
    tile: ReactNode
    edge: string
  }[]
  className?: string
}) {
  const { go } = useSectionJump(links.map((one) => one.slug))
  const list = useRef<HTMLUListElement>(null)
  const wheel = useRef({
    turn: START,
    speed: 0,
    open: links.map(() => 0),
    held: -1,
    /** The icon being brought to the middle, for the keyboard. */
    aim: -1,
    drag: null as null | { x: number; at: number; far: number },
    still: true,
    seen: false,
    frame: 0,
    last: 0,
  })

  const draw = (time: number) => {
    const now = wheel.current
    const el = list.current
    if (!el) return
    const passed = now.last ? Math.min(time - now.last, 64) : 16
    now.last = time
    const ease = (over: number) =>
      now.still ? 1 : 1 - Math.exp(-passed / over)

    const cruise = now.still || now.held >= 0 || now.drag ? 0 : SPEED
    // It is caught quickly and let go gently.
    now.speed += (cruise - now.speed) * ease(cruise ? 700 : 110)
    if (!now.drag) now.turn += (now.speed * passed) / 1000
    let away = 0
    if (now.aim >= 0) {
      const n = links.length
      away = (((now.aim - now.turn) % n) + n) % n
      if (away > n / 2) away -= n
      now.turn += away * ease(140)
    }
    let moving = Math.abs(away) > 0.002 || Math.abs(now.speed) > 0.002
    now.open = now.open.map((was, k) => {
      const to = k === now.held ? 1 : 0
      const is = was + (to - was) * ease(75)
      if (Math.abs(to - is) < 0.003) return to
      moving = true
      return is
    })

    poses(now.turn, now.open).forEach((pose, k) => {
      const item = el.children[k] as HTMLElement
      const [slab, face, name] = item.firstElementChild!
        .children as unknown as HTMLElement[]
      const look = dress(pose)
      item.style.zIndex = look.order
      item.style.opacity = look.seen
      slab!.style.transform = look.slab
      face!.style.transform = look.face
      face!.style.setProperty("--shade", look.shade)
      name!.style.transform = look.name
      name!.style.opacity = look.named
    })

    now.frame = now.seen && (moving || cruise) ? requestAnimationFrame(draw) : 0
    if (!now.frame) now.last = 0
  }

  const wake = () => {
    wheel.current.frame ||= requestAnimationFrame(draw)
  }

  // It turns only while it can be seen, and not for a reader who asks for less.
  useEffect(() => {
    const now = wheel.current
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const heed = () => {
      now.still = calm.matches
      wake()
    }
    const seen = new IntersectionObserver(([entry]) => {
      now.seen = !!entry?.isIntersecting
      if (now.seen) wake()
    })
    heed()
    seen.observe(list.current!)
    calm.addEventListener("change", heed)
    return () => {
      seen.disconnect()
      calm.removeEventListener("change", heed)
      cancelAnimationFrame(now.frame)
      now.frame = 0
    }
    // `wake` reads nothing but refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const hold = (k: number) => {
    const now = wheel.current
    now.held = k
    now.aim = -1
    wake()
  }

  const under = (event: ReactPointerEvent) =>
    [...list.current!.children].indexOf(
      (event.target as Element).closest("li")!
    )

  const move = (event: ReactPointerEvent<HTMLUListElement>) => {
    const now = wheel.current
    if (!now.drag) {
      const k = under(event)
      if (event.pointerType === "mouse" && k >= 0 && k !== now.held) hold(k)
      return
    }
    const by = event.clientX - now.drag.x
    now.drag.far += Math.abs(by)
    if (now.drag.far < 8) return
    if (!event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.setPointerCapture(event.pointerId)
    const slot =
      list.current!.firstElementChild!.clientWidth *
      OUTER *
      ((190 / links.length) * (Math.PI / 180))
    const spun = -by / slot
    const since = Math.max(8, event.timeStamp - now.drag.at)
    now.turn += spun
    now.speed = Math.max(-9, Math.min(9, (spun / since) * 1000))
    now.drag.x = event.clientX
    now.drag.at = event.timeStamp
    now.held = -1
    wake()
  }

  const drop = (event: ReactPointerEvent<HTMLUListElement>) => {
    const now = wheel.current
    // The click that ends a spin comes after this, and is not a choice.
    const spun = !!now.drag && now.drag.far >= 8
    now.drag = null
    event.currentTarget.toggleAttribute("data-spun", spun)
    if (event.pointerType !== "mouse") now.held = -1
    wake()
  }

  return (
    // An open icon pushes the others apart, on a phone past the screen's edge.
    <div className={cn("overflow-x-clip", className)}>
      <ul
        ref={list}
        aria-label="Apps on this page"
        onPointerDown={(event) => {
          if (event.button) return
          const now = wheel.current
          event.currentTarget.removeAttribute("data-spun")
          now.drag = { x: event.clientX, at: event.timeStamp, far: 0 }
          hold(under(event))
        }}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={drop}
        onPointerLeave={() => {
          if (!wheel.current.drag) hold(-1)
        }}
        onClickCapture={(event) => {
          if (!event.currentTarget.hasAttribute("data-spun")) return
          event.preventDefault()
          event.stopPropagation()
        }}
        className="ring-in relative mx-auto h-22 w-[calc(5.5rem*3.7)] max-w-full touch-pan-y select-none sm:h-28 sm:w-[calc(7rem*3.7)]"
      >
        {poses(
          START,
          links.map(() => 0)
        ).map((pose, k) => {
          const one = links[k]!
          const look = dress(pose)
          return (
            <li
              key={one.slug}
              style={{ zIndex: look.order, opacity: look.seen }}
              className="pointer-events-none absolute inset-y-0 left-1/2 -ml-11 w-22 sm:-ml-14 sm:w-28"
            >
              <Link
                href={`/everyday-apps#${one.slug}`}
                prefetch={false}
                draggable={false}
                aria-label={one.name}
                onClick={(event) => go(event, k)}
                onFocus={(event) => {
                  if (!event.currentTarget.matches(":focus-visible")) return
                  hold(k)
                  wheel.current.aim = k
                }}
                onBlur={() => hold(-1)}
                className="group/app block size-full outline-none"
              >
                <span
                  style={{ transform: look.slab, background: one.edge }}
                  className="pointer-events-auto absolute inset-0 rounded-[23%]"
                />
                <span
                  style={
                    {
                      transform: look.face,
                      "--shade": look.shade,
                    } as CSSProperties
                  }
                  className="pointer-events-auto absolute inset-0 overflow-hidden rounded-[23%] group-focus-visible/app:ring-3 group-focus-visible/app:ring-ring after:absolute after:inset-0 after:rounded-[inherit] after:bg-black/(--shade) after:ring-1 after:ring-black/8 after:ring-inset"
                >
                  {one.tile}
                </span>
                <span
                  aria-hidden="true"
                  style={{ transform: look.name, opacity: look.named }}
                  className="absolute inset-x-0 bottom-[calc(106%+0.75rem)] flex justify-center"
                >
                  <span className="relative rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background before:absolute before:-bottom-1 before:left-1/2 before:size-2 before:-translate-x-1/2 before:rotate-45 before:rounded-[1px] before:bg-foreground">
                    {one.name}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
