"use client"

import {
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react"
import Link from "next/link"

import {
  type GlassDrawing,
  glassDrawing,
  PITCH,
} from "@/components/apps/glass-drawing"
import { photograph } from "@/components/apps/photograph"
import { useSectionJump } from "@/hooks/use-section-jump"
import { cn } from "@/lib/utils"

/**
 * Icons passing the middle in a second, and how much slower one goes while it
 * is there: each lingers in the gap long enough to be read.
 */
const SPEED = 0.76
const LINGER = 0.78

/** The icons behind the glass are smeared, so small pictures will do. */
const PICTURE = 160

/** The canvas's room for the panes' shadow, above and below, in pixels. */
const ROOM = 32

/** How far icon `k` is from the middle, in icons, the short way round. */
function offset(k: number, at: number, n: number) {
  const away = (((k - at) % n) + n) % n
  return away >= n / 2 ? away - n : away
}

/** Rounded, so server and browser agree. In icons' widths, which `%` is. */
const placed = (off: number) => `translateX(${(off * PITCH * 100).toFixed(2)}%)`

/** The page's own colour, read as bytes: the token is written in `oklch`. */
function paper(): [number, number, number] {
  const dot = document.createElement("canvas").getContext("2d")!
  dot.fillStyle = "#fff"
  dot.fillStyle = getComputedStyle(document.documentElement)
    .getPropertyValue("--background")
    .trim()
  dot.fillRect(0, 0, 1, 1)
  const [r, g, b] = dot.getImageData(0, 0, 1, 1).data
  return [r! / 255, g! / 255, b! / 255]
}

/**
 * Every app's icon in a row that drifts behind two panes of ribbed glass. Each
 * is a smear of its own colours until it reaches the gap between them, and
 * there it is sharp. Zafar's pick of ten sketches, 21 Dec 2026.
 *
 * The row stops for the pointer, which names the icon under it, sharp or not.
 * It can be pulled along by hand, and Tab brings each icon to the gap.
 *
 * Each links to its screen. On the page itself a click travels there with
 * `useSectionJump`; anywhere else the link opens the page at it.
 *
 * The icons are ordinary links under the glass, and only the glass is drawn.
 * Until it is, and where it cannot be, the panes are frosted with plain CSS.
 */
export function AppGlass({
  links,
  className,
}: {
  links: readonly { slug: string; name: string; tile: ReactNode }[]
  className?: string
}) {
  const { go } = useSectionJump(links.map((one) => one.slug))
  const stage = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const row = useRef({
    at: 0,
    /** From 0, stopped, to 1, drifting. */
    drift: 0,
    /** What is left of a pull by hand, in icons a second. */
    thrown: 0,
    over: false,
    held: -1,
    /** The icon being brought to the gap, for the keyboard. */
    aim: -1,
    drag: null as null | { x: number; at: number; far: number },
    still: true,
    seen: false,
    frame: 0,
    last: 0,
    icon: 0,
    outer: 0,
    glass: null as null | GlassDrawing,
  })

  const draw = (time: number) => {
    const now = row.current
    const el = list.current
    if (!el) return
    const n = links.length
    const passed = now.last ? Math.min(time - now.last, 64) : 16
    now.last = time
    const ease = (over: number) =>
      now.still ? 1 : 1 - Math.exp(-passed / over)

    const stops = now.still || now.over || now.held >= 0 || !!now.drag
    // It is caught quickly and let go gently.
    now.drift += ((stops ? 0 : 1) - now.drift) * ease(stops ? 110 : 600)
    let moving = !stops || now.drift > 0.002
    if (!now.drag) {
      const slow = 1 - LINGER * Math.cos(now.at * Math.PI * 2)
      now.at += ((now.drift * SPEED * slow + now.thrown) * passed) / 1000
      now.thrown *= Math.exp(-passed / 320)
      if (Math.abs(now.thrown) < 0.02) now.thrown = 0
      moving ||= now.thrown !== 0
    }
    if (now.aim >= 0) {
      const away = offset(now.aim, now.at, n)
      now.at += away * ease(120)
      if (Math.abs(away) < 0.001) now.at = now.aim
      else moving = true
    }
    now.at = ((now.at % n) + n) % n

    for (let k = 0; k < n; k++)
      (el.children[k] as HTMLElement).style.transform = placed(
        offset(k, now.at, n)
      )
    now.glass?.draw(now.at)

    if (now.held >= 0) {
      const name = label.current!
      const far = Math.max(0, now.outer - name.offsetWidth / 2)
      const x = offset(now.held, now.at, n) * PITCH * now.icon
      name.style.transform = `translateX(${Math.min(far, Math.max(-far, x)).toFixed(1)}px)`
    }

    now.frame = now.seen && moving ? requestAnimationFrame(draw) : 0
    if (!now.frame) now.last = 0
  }

  const wake = () => {
    row.current.frame ||= requestAnimationFrame(draw)
  }

  useEffect(() => {
    const now = row.current
    const el = canvas.current!
    const panes = [
      ...stage.current!.querySelectorAll<HTMLElement>("[data-pane]"),
    ]
    let gone = false

    const fit = () => {
      const box = stage.current!.getBoundingClientRect()
      const right = panes[1]!.getBoundingClientRect()
      const middle = box.left + box.width / 2
      const dots = Math.min(2, window.devicePixelRatio)
      const height = box.height + ROOM * 2
      now.icon = list.current!.firstElementChild!.clientWidth
      now.outer = right.right - middle
      if (!now.glass) return
      el.width = Math.round(box.width * dots)
      el.height = Math.round(height * dots)
      now.glass.fit({
        width: box.width,
        height,
        icon: now.icon,
        inner: right.left - middle,
        outer: now.outer,
        high: box.height,
      })
      // Sizing a canvas wipes it, so the glass goes straight back on.
      now.glass.draw(now.at)
    }
    const colour = () => {
      now.glass?.colour(paper())
      now.glass?.draw(now.at)
    }

    /** The panes in plain CSS, for before the drawing and for without it. */
    const drawn = (yes: boolean) => {
      el.style.opacity = yes ? "1" : "0"
      for (const pane of panes)
        pane.style.visibility = yes ? "hidden" : "visible"
    }

    const start = async () => {
      const tiles = [
        ...list.current!.querySelectorAll<HTMLElement>("[data-tile]"),
      ]
      const pictures = await Promise.all(
        tiles.map((tile) => photograph(tile, PICTURE))
      )
      if (gone) return
      const strip = document.createElement("canvas")
      strip.width = PICTURE * pictures.length
      strip.height = PICTURE
      const ctx = strip.getContext("2d")!
      pictures.forEach((one, k) => ctx.drawImage(one, k * PICTURE, 0))
      now.glass = glassDrawing(el, strip, pictures.length)
      if (!now.glass) return
      colour()
      fit()
      drawn(true)
    }
    // A picture that will not load leaves the frosted panes where they are.
    start().catch(() => {})

    // It drifts only while it can be seen, and not for a reader who asks for
    // less motion.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const heed = () => {
      now.still = calm.matches
      wake()
    }
    const seen = new IntersectionObserver(([entry]) => {
      now.seen = !!entry?.isIntersecting
      if (now.seen) wake()
    })
    const sized = new ResizeObserver(fit)
    const themed = new MutationObserver(colour)
    // A phone short of memory takes the drawing back.
    const lost = () => {
      now.glass = null
      drawn(false)
    }
    heed()
    seen.observe(stage.current!)
    sized.observe(stage.current!)
    themed.observe(document.documentElement, { attributeFilter: ["class"] })
    calm.addEventListener("change", heed)
    el.addEventListener("webglcontextlost", lost)
    return () => {
      gone = true
      seen.disconnect()
      sized.disconnect()
      themed.disconnect()
      calm.removeEventListener("change", heed)
      el.removeEventListener("webglcontextlost", lost)
      cancelAnimationFrame(now.frame)
      now.frame = 0
      now.glass = null
    }
    // `wake` reads nothing but refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const hold = (k: number) => {
    const now = row.current
    now.held = k
    now.aim = -1
    const name = label.current!
    if (k >= 0) name.textContent = links[k]!.name
    name.style.opacity = k >= 0 ? "1" : "0"
    wake()
  }

  const under = (event: ReactPointerEvent) =>
    [...list.current!.children].indexOf(
      (event.target as Element).closest("li")!
    )

  const move = (event: ReactPointerEvent<HTMLUListElement>) => {
    const now = row.current
    if (!now.drag) {
      if (event.pointerType !== "mouse") return
      const k = under(event)
      now.over = true
      if (k !== now.held) hold(k)
      return
    }
    const by = event.clientX - now.drag.x
    now.drag.far += Math.abs(by)
    if (now.drag.far < 8) return
    if (!event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.setPointerCapture(event.pointerId)
    const pulled = -by / (now.icon * PITCH)
    const since = Math.max(8, event.timeStamp - now.drag.at)
    now.at += pulled
    now.thrown = Math.max(-9, Math.min(9, (pulled / since) * 1000))
    now.drag.x = event.clientX
    now.drag.at = event.timeStamp
    if (now.held >= 0) hold(-1)
    wake()
  }

  const drop = (event: ReactPointerEvent<HTMLUListElement>) => {
    const now = row.current
    // The click that ends a pull comes after this, and is not a choice.
    const pulled = !!now.drag && now.drag.far >= 8
    // Held still before it was let go: it was put there, not thrown.
    if (now.drag && event.timeStamp - now.drag.at > 80) now.thrown = 0
    now.drag = null
    event.currentTarget.toggleAttribute("data-pulled", pulled)
    if (event.pointerType !== "mouse") hold(-1)
    wake()
  }

  return (
    // On a phone it runs to the screen's own edges.
    <div className={cn("-mx-6 overflow-x-clip lg:mx-0", className)}>
      <div
        ref={stage}
        className="relative mx-auto h-[calc(var(--icon)*1.625)] max-w-250 [--icon:5.75rem] sm:[--icon:8rem]"
      >
        <ul
          ref={list}
          aria-label="Apps on this page"
          onPointerDown={(event) => {
            if (event.button) return
            const now = row.current
            event.currentTarget.removeAttribute("data-pulled")
            now.drag = { x: event.clientX, at: event.timeStamp, far: 0 }
            now.thrown = 0
            hold(under(event))
          }}
          onPointerMove={move}
          onPointerUp={drop}
          onPointerCancel={drop}
          onPointerLeave={() => {
            row.current.over = false
            if (!row.current.drag) hold(-1)
          }}
          onClickCapture={(event) => {
            if (!event.currentTarget.hasAttribute("data-pulled")) return
            event.preventDefault()
            event.stopPropagation()
          }}
          className="absolute inset-0 touch-pan-y [mask-image:linear-gradient(to_right,transparent_var(--end),#000_calc(var(--end)+var(--icon)*0.9),#000_calc(100%-var(--end)-var(--icon)*0.9),transparent_calc(100%-var(--end)))] select-none [--end:max(0.75rem,50%-var(--icon)*3.5625)]"
        >
          {links.map((one, k) => (
            <li
              key={one.slug}
              style={{ transform: placed(offset(k, 0, links.length)) }}
              className="absolute top-1/2 left-1/2 -mt-[calc(var(--icon)/2)] -ml-[calc(var(--icon)/2)] size-(--icon)"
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
                  row.current.aim = k
                }}
                onBlur={() => hold(-1)}
                className="relative block size-full rounded-[23%] shadow-[0_9px_22px_-2px_rgb(0_0_0/0.16)] outline-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-black/8 after:ring-inset focus-visible:ring-3 focus-visible:ring-ring dark:after:ring-white/12"
              >
                <span
                  data-tile=""
                  className="block size-full overflow-hidden rounded-[inherit]"
                >
                  {one.tile}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {["right", "left"].map((side) => (
          <span
            key={side}
            data-pane=""
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-0 w-[min(var(--icon)*2.875,50%-var(--icon)*0.6875-0.75rem)] rounded-[calc(var(--icon)*0.203)] bg-foreground/3 ring-1 ring-foreground/5 backdrop-blur-xl ring-inset",
              side === "right"
                ? "right-[calc(50%+var(--icon)*0.6875)]"
                : "left-[calc(50%+var(--icon)*0.6875)]"
            )}
          />
        ))}
        <canvas
          ref={canvas}
          aria-hidden="true"
          style={{ top: -ROOM, height: `calc(100% + ${ROOM * 2}px)` }}
          className="pointer-events-none absolute left-0 w-full opacity-0 transition-opacity duration-500"
        />
        {/* The name of the icon under the pointer, over the glass. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[calc(50%+var(--icon)/2)] left-1/2"
        >
          <span
            ref={label}
            className="absolute bottom-2 left-0 block -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity duration-150"
          />
        </span>
      </div>
    </div>
  )
}
