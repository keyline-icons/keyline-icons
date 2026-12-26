"use client"

import * as React from "react"

import {
  CORNERS,
  Glyph,
  STYLES,
  artOf,
  type Corners,
  type IconArt,
  type Style,
  type StyleArt,
} from "@/components/glyph"
import { Segmented, SegmentedItem } from "@/components/segmented"
import { cn } from "@/lib/utils"

const STYLE_LABELS: Record<Style, string> = {
  stroke: "Stroke",
  "two-tone": "Two-tone",
  duotone: "Duotone",
  fill: "Fill",
}

type Look = {
  style: Style
  corners: Corners
  icons: Readonly<Record<string, IconArt>>
}

/** What `.scene-icon` in `app/globals.css` sets, and nothing besides. */
const OUTLINE: Record<string, string> = {
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
}

const isPlainOutline = ({ root }: StyleArt) =>
  Object.keys(root).length === Object.keys(OUTLINE).length &&
  Object.entries(OUTLINE).every(([name, value]) => root[name] === value)

const LookContext = React.createContext<Look | null>(null)

/** One icon on the stage, drawn in whatever the switches say. */
export function SceneIcon({
  name,
  size,
  className,
  on,
}: {
  name: string
  size: number
  className?: string
  on?: boolean
}) {
  const look = React.useContext(LookContext)!
  const icon = look.icons[name]!
  const art =
    artOf(icon, on ? "fill" : look.style, look.corners) ??
    // A look still on its way: what the page came with, until it lands.
    (on && icon.art.fill ? icon.art.fill : icon.art.stroke!)

  // The attributes nearly every outline shares come from `.scene-icon`, since
  // a page of these screens draws hundreds of them.
  if (isPlainOutline(art))
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className ? `scene-icon ${className}` : "scene-icon"}
        dangerouslySetInnerHTML={{ __html: art.body }}
      />
    )
  return <Glyph art={art} size={size} stroke={2} className={className} />
}

/**
 * Icons that answer to one style switch and one corner switch.
 *
 * `children` comes in drawn, from the server: only the icons in it are live,
 * and each is sent once however often it is used.
 *
 * With `rest`, `icons` holds only the look the page opens in, and `rest` is a
 * file of the same icons in all eight, fetched when a hand reaches the
 * switches. Until it lands the screens stay as they were.
 */
export function LookStage({
  icons,
  rest,
  initial = "stroke",
  switchesClassName,
  children,
}: {
  icons: Look["icons"]
  rest?: string
  initial?: Style
  switchesClassName?: string
  children: React.ReactNode
}) {
  const [style, setStyle] = React.useState<Style>(initial)
  const [corners, setCorners] = React.useState<Corners>("regular")
  const [every, setEvery] = React.useState<Look["icons"]>()
  const look = React.useMemo(
    () => ({ style, corners, icons: every ?? icons }),
    [style, corners, every, icons]
  )

  const asked = React.useRef(false)
  const fetchRest = () => {
    if (!rest || asked.current) return
    asked.current = true
    fetch(rest)
      .then((reply) =>
        reply.ok ? reply.json() : Promise.reject(new Error(`${reply.status}`))
      )
      .then(setEvery)
      // The next touch of a switch asks again.
      .catch(() => void (asked.current = false))
  }

  return (
    <>
      <div
        onPointerEnter={fetchRest}
        onFocus={fetchRest}
        onClick={fetchRest}
        className={cn(
          "flex flex-wrap items-center justify-center gap-2",
          switchesClassName
        )}
      >
        <Segmented aria-label="Style">
          {STYLES.map((value) => (
            <SegmentedItem
              key={value}
              active={style === value}
              onClick={() => setStyle(value)}
              className="px-2.5 sm:px-3"
            >
              {STYLE_LABELS[value]}
            </SegmentedItem>
          ))}
        </Segmented>
        <Segmented aria-label="Corners">
          {CORNERS.map((value) => (
            <SegmentedItem
              key={value}
              active={corners === value}
              onClick={() => setCorners(value)}
              className="px-2.5 sm:px-3"
            >
              {value === "sharp" ? "Sharp" : "Rounded"}
            </SegmentedItem>
          ))}
        </Segmented>
      </div>
      <LookContext value={look}>{children}</LookContext>
    </>
  )
}

/**
 * A category's app mock-up under a style and a corner switch.
 *
 * The screen itself comes in drawn, as `children` from the server, so none of
 * the 42 is in the page's script.
 *
 * One screen with a switch rather than a screen per style: there are eight
 * looks, and the same screen changing under the eye compares them better than
 * eight copies would. It is a picture, so nothing in it can be pressed.
 */
export function IconScene({
  alt,
  icons,
  initial,
  children,
}: {
  alt: string
  icons: Look["icons"]
  initial?: Style
  children: React.ReactNode
}) {
  return (
    <div>
      <LookStage icons={icons} initial={initial}>
        <div
          role="img"
          data-nosnippet=""
          aria-label={alt}
          className="@container relative mt-4 h-120 overflow-hidden rounded-xl bg-muted"
        >
          {children}
        </div>
      </LookStage>
    </div>
  )
}
