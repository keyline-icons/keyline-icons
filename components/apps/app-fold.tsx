"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import Link from "next/link"

import { FOLD, foldDrawing, ROOM } from "@/components/apps/fold-drawing"
import { photograph } from "@/components/apps/photograph"
import { cn } from "@/lib/utils"

/** How long an icon stands still between two folds. */
const REST = 900
/** The name changes with the half that brings the new icon in. */
const NAMED = 600

/**
 * One app's icon that keeps folding into the next one behind frosted glass,
 * after Dmitry Lepisov's folding logo (his ask, 21 Dec 2026). The homepage's way in to the page: it shows one app at a time, so it
 * cannot be the page's own list. That is `AppGlass`.
 *
 * It waits while it is out of sight or under the pointer, and a reader who asks
 * for less motion gets the first icon, still.
 */
export function AppFold({
  links,
  className,
}: {
  links: readonly {
    slug: string
    name: string
    kind: string
    tile: ReactNode
  }[]
  className?: string
}) {
  const [shown, show] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tiles = useRef<HTMLSpanElement>(null)
  /** Under the pointer or focused: it finishes the turn and waits. */
  const waits = useRef(false)

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const el = canvas.current!
    const all = [...tiles.current!.children] as HTMLElement[]
    const drawing = foldDrawing(el)
    if (!drawing) return
    let running = 0
    let gone = false
    let at = 0
    const nap = (ms: number) => new Promise((done) => setTimeout(done, ms))

    /** `run` is this call's own number: a later one, or 0, ends it. */
    const play = async (run: number) => {
      const wide = all[0]!.offsetWidth * Math.min(3, window.devicePixelRatio)
      const size = Math.round(wide / 2) * 2
      const picture = async (k: number) =>
        drawing.picture(await photograph(all[k]!, size))
      let from = await picture(at)
      if (running !== run) return drawing.drop(from)
      // Sizing a canvas wipes it, so the icon goes straight back on.
      el.width = el.height = Math.round((size * ROOM) / 2) * 2
      drawing.draw(from, from, 0)
      el.style.opacity = "1"
      tiles.current!.style.opacity = "0"
      while (running === run) {
        const next = (at + 1) % all.length
        const [to] = await Promise.all([picture(next), nap(REST)])
        while (running === run && waits.current) await nap(120)
        if (running === run) {
          let named = false
          await new Promise<void>((done) => {
            let began = 0
            const draw = (time: number) => {
              began ||= time
              const t = Math.min(FOLD, time - began)
              drawing.draw(from, to, t)
              if (t >= NAMED && !named && !gone) {
                named = true
                show(next)
              }
              if (t < FOLD) requestAnimationFrame(draw)
              else done()
            }
            requestAnimationFrame(draw)
          })
          drawing.drop(from)
          from = to
          at = next
        } else drawing.drop(to)
      }
      drawing.drop(from)
    }

    let runs = 0
    let seen = false
    const heed = () => {
      const go = seen && !calm.matches
      if (!go) running = 0
      else if (!running) void play((running = ++runs))
    }
    const watch = new IntersectionObserver(([entry]) => {
      seen = !!entry?.isIntersecting
      heed()
    })
    watch.observe(el)
    calm.addEventListener("change", heed)
    // A phone short of memory takes the drawing back: the plain icon returns.
    const lost = () => {
      gone = true
      watch.disconnect()
      running = 0
      el.style.opacity = "0"
      tiles.current!.style.opacity = "1"
      show(0)
    }
    el.addEventListener("webglcontextlost", lost)
    return () => {
      running = 0
      watch.disconnect()
      calm.removeEventListener("change", heed)
      el.removeEventListener("webglcontextlost", lost)
    }
  }, [])

  const one = links[shown]!
  return (
    <Link
      href={`/everyday-apps#${one.slug}`}
      prefetch={false}
      aria-label="Your everyday apps"
      onPointerEnter={() => (waits.current = true)}
      onPointerLeave={() => (waits.current = false)}
      onFocus={() => (waits.current = true)}
      onBlur={() => (waits.current = false)}
      className={cn(
        "group mx-auto block w-fit text-center outline-none",
        className
      )}
    >
      <span className="relative mx-auto block size-36 rounded-[23%] [filter:drop-shadow(0_0_0.5px_rgb(0_0_0/0.35))_drop-shadow(0_8px_14px_rgb(0_0_0/0.14))] group-focus-visible:ring-3 group-focus-visible:ring-ring">
        <span ref={tiles} aria-hidden="true">
          {links.map((each, k) => (
            <span
              key={each.slug}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-[23%]",
                k > 0 && "invisible"
              )}
            >
              {each.tile}
            </span>
          ))}
        </span>
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="absolute -inset-[25%] size-[150%] max-w-none opacity-0"
        />
      </span>
      <span
        key={one.slug}
        aria-hidden="true"
        className="mt-5 block animate-in text-lg font-semibold tracking-tight duration-300 fade-in"
      >
        {one.name}
        <span className="block text-sm font-normal tracking-normal text-muted-foreground">
          {one.kind}
        </span>
      </span>
    </Link>
  )
}
