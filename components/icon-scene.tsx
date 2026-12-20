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
} from "@/components/glyph"
import { Segmented, SegmentedItem } from "@/components/segmented"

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
  return (
    <Glyph
      art={
        artOf(icon, on ? "fill" : look.style, look.corners) ?? icon.art.stroke!
      }
      size={size}
      stroke={2}
      className={className}
    />
  )
}

/**
 * A category's app mock-up under a style and a corner switch.
 *
 * The screen itself comes in drawn, as `children` from the server, so none of
 * the 41 is in the page's script: only the icons on it are live, and each icon
 * is sent once however often the screen uses it.
 *
 * One screen with a switch rather than a screen per style: there are eight
 * looks, and the same screen changing under the eye compares them better than
 * eight copies would. It is a picture, so nothing in it can be pressed.
 */
export function IconScene({
  alt,
  icons,
  initial = "stroke",
  children,
}: {
  alt: string
  icons: Look["icons"]
  initial?: Style
  children: React.ReactNode
}) {
  const [style, setStyle] = React.useState<Style>(initial)
  const [corners, setCorners] = React.useState<Corners>("regular")
  const look = React.useMemo(
    () => ({ style, corners, icons }),
    [style, corners, icons]
  )

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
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
      <div
        role="img"
        data-nosnippet=""

        aria-label={alt}
        className="@container relative mt-4 h-120 overflow-hidden rounded-xl bg-muted"
      >
        <LookContext value={look}>{children}</LookContext>
      </div>
    </div>
  )
}
