"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"

import {
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  StarShooting,
} from "@/components/icons"
import { Segmented, SegmentedItem } from "@/components/segmented"
import { Button } from "@/components/ui/button"
import { track } from "@/lib/analytics"
import { iconHref } from "@/lib/icon-pages"
import { createSky, type Sky, type SkyState } from "@/lib/sky-engine"
import { GAME_STYLES } from "@/lib/sky-figure"
import { SKY_ICONS } from "@/lib/sky-icons"
import { cn } from "@/lib/utils"

const STYLE_NAMES = ["Stroke", "Two-tone", "Duotone", "Fill"]

/** Less height than this between the words is no room to draw in, in pixels. */
const LEAST_ROOM = 110

/** `hot-air-balloon` as a person would write it. */
const spoken = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1).replaceAll("-", " ")

/**
 * The star game: an icon as loose stars, joined by moving over them, which then
 * fills with dust in each of the four styles.
 *
 * Fills its nearest positioned parent and follows the site's theme: light on
 * black in the dark one, ink on white in the light one. The parent paints the
 * black or the white, so the page is right before this arrives.
 *
 * It is on the 404 and nowhere else. The words there are marked
 * `data-sky-clear`, and the stars start under them.
 *
 * Never imported directly: see `SkyGameLazy`.
 */
export function SkyGame() {
  const root = React.useRef<HTMLDivElement>(null)
  const panel = React.useRef<HTMLDivElement>(null)
  const joining = React.useRef<HTMLDivElement>(null)
  const joinButton = React.useRef<HTMLButtonElement>(null)
  const nextButton = React.useRef<HTMLButtonElement>(null)
  const sky = React.useRef<Sky | null>(null)
  const [state, setState] = React.useState<SkyState>({
    phase: "loading",
    name: null,
    style: 0,
    markup: null,
    learned: false,
    filling: false,
    playable: true,
  })
  const [copied, setCopied] = React.useState<"yes" | "refused" | null>(null)

  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const made = createSky({
      root: element,
      names: SKY_ICONS,
      margins: () => {
        const clear =
          element.parentElement?.querySelector<HTMLElement>("[data-sky-clear]")
        const top = clear ? clear.offsetTop + clear.offsetHeight + 16 : 96
        const floor = (panel.current?.offsetTop ?? element.clientHeight) - 16
        const fits = floor - top >= LEAST_ROOM
        /* With nothing under them the words go to the middle. Moved and not laid
           out again: `offsetTop` does not see it, so what decides this is never
           changed by it, and a window made taller gets its game back. */
        if (clear) {
          const middle = (element.clientHeight - clear.offsetHeight) / 2
          clear.style.translate = fits ? "" : `0 ${middle - clear.offsetTop}px`
        }
        if (!fits) return null
        return { top, bottom: element.clientHeight - floor }
      },
      words: () => [
        element.parentElement?.querySelector("[data-sky-clear]"),
        panel.current,
      ],
      onChange: setState,
    })
    sky.current = made
    return () => {
      made.destroy()
      sky.current = null
    }
  }, [])

  // After the effect above, so a sky made in the same pass is told too.
  const paper = useTheme().resolvedTheme !== "dark"
  React.useEffect(() => sky.current?.setPaper(paper), [paper])

  const { phase, name, style, markup, learned, filling, playable } = state
  const drawn = phase === "drawn"

  /* Each half of the game takes the other's controls away, and a control that
     goes while it has the focus drops a keyboard at the top of the page. So the
     focus crosses with the game: before paint, while it is still where it was. */
  React.useLayoutEffect(() => {
    const { activeElement } = document
    if (drawn && joining.current?.contains(activeElement)) {
      nextButton.current?.focus({ preventScroll: true })
    } else if (!drawn && panel.current?.contains(activeElement)) {
      joinButton.current?.focus({ preventScroll: true })
    }
  }, [drawn])

  const copy = async () => {
    if (!markup || !name) return
    try {
      await navigator.clipboard.writeText(markup)
      setCopied("yes")
      track("icon_copy", {
        icon: name,
        style: GAME_STYLES[style],
        format: "svg",
        surface: "sky",
      })
    } catch {
      // Said on the button, not in a toast: the 404 carries no `Toaster`.
      setCopied("refused")
    }
    window.setTimeout(() => setCopied(null), 1600)
  }

  return (
    <div
      ref={root}
      className="absolute inset-0 touch-none overflow-hidden select-none"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-20 px-6 text-center transition-opacity duration-500 short:bottom-16",
          !playable && "invisible",
          (phase !== "joining" || learned || filling) && "opacity-0"
        )}
      >
        <p className="text-balance">
          <span className="pointer-coarse:hidden">
            Move over the stars to draw an icon
          </span>
          <span className="hidden pointer-coarse:inline">
            Drag across the stars to draw an icon
          </span>
        </p>
      </div>

      <div
        ref={joining}
        inert={drawn}
        className={cn(
          "absolute inset-x-0 bottom-6 flex justify-center transition-opacity duration-500 short:bottom-4",
          !playable && "invisible",
          (phase !== "joining" || filling) && "pointer-events-none opacity-0"
        )}
      >
        <div className="relative">
          {/* The same move without a pointer, hidden until it has the focus.
              Out of the flow, or losing the focus to a press on Auto-fill would
              move Auto-fill out from under the press. */}
          <Button
            ref={joinButton}
            variant="secondary"
            size="lg"
            onClick={() => sky.current?.joinNext()}
            className="pointer-events-none absolute right-full mr-2 opacity-0 focus-visible:opacity-100"
          >
            Join a star
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => sky.current?.fill()}
          >
            <StarShooting data-icon="inline-start" />
            Auto-fill
          </Button>
        </div>
      </div>

      {/* Invisible where there is no room and never `hidden`, since how tall it
          is is what says whether there is. */}
      <div
        ref={panel}
        inert={!drawn}
        className={cn(
          "absolute bottom-6 left-1/2 flex w-max max-w-full -translate-x-1/2 flex-col items-center gap-4 px-6 text-center transition duration-500 short:bottom-4 short:gap-2",
          !playable && "invisible",
          !drawn && "translate-y-2 opacity-0"
        )}
      >
        <h2
          aria-live="polite"
          className="text-2xl font-semibold tracking-tight short:text-xl"
        >
          {drawn && name ? spoken(name) : "\u00a0"}
        </h2>
        <Segmented aria-label="Style">
          {STYLE_NAMES.map((label, index) => (
            <SegmentedItem
              key={label}
              active={index === style}
              onClick={() => sky.current?.setStyle(index)}
            >
              {label}
            </SegmentedItem>
          ))}
        </Segmented>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Button
            ref={nextButton}
            size="lg"
            onClick={() => sky.current?.next()}
          >
            Next icon
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => sky.current?.again()}
          >
            <RotateCcw data-icon="inline-start" />
            Try again
          </Button>
          <Button
            size="lg"
            variant="secondary"
            aria-describedby="sky-copy-note"
            onClick={copy}
          >
            {copied === "yes" ? (
              <Check data-icon="inline-start" />
            ) : (
              <Copy data-icon="inline-start" />
            )}
            {copied === "yes"
              ? "Copied"
              : copied === "refused"
                ? "Couldn't copy"
                : "Copy SVG"}
          </Button>
          <Button
            size="lg"
            variant="secondary"
            render={<Link href={name ? iconHref(name) : "/icons"} />}
            nativeButton={false}
          >
            Open icon
          </Button>
        </div>
        {/* What the button copies, drawn as it copies. The dust is the only
            version anyone has seen here, so it is the one they would expect. */}
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="size-6 shrink-0"
            dangerouslySetInnerHTML={{ __html: markup ?? "" }}
          />
          <p id="sky-copy-note" className="text-sm font-medium text-balance">
            Copies as a plain icon, no dust effect.
          </p>
        </div>
      </div>
    </div>
  )
}
