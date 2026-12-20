"use client"

import * as React from "react"

import {
  CORNERS,
  Glyph,
  STYLES,
  artOf,
  type Corners,
  type Style,
} from "@/components/glyph"
import { PhoneToggleFace } from "@/components/phone-toggle"
import { Segmented, SegmentedItem } from "@/components/segmented"
import type { IconSceneRow } from "@/lib/icon-choices"
import type { Icon } from "@/lib/icons"

const STYLE_LABELS: Record<Style, string> = {
  stroke: "Stroke",
  "two-tone": "Two-tone",
  duotone: "Duotone",
  fill: "Fill",
}

export type SceneRow = IconSceneRow & Pick<Icon, "art" | "sharp">

/**
 * A category's icons doing their job: one app panel, at the size and beside the
 * words they would have in a product, with the style and the corners on a
 * switch.
 *
 * A wall of tiles shows what is drawn and not how it looks in use. One panel
 * with a switch rather than a panel per style side by side: there are eight
 * looks, and the same rows changing under the eye compares them better than
 * eight copies would.
 *
 * The rows are a picture, so nothing in them can be pressed. The links are in
 * the table underneath.
 */
export function IconScene({
  title,
  rows,
}: {
  title: string
  rows: readonly SceneRow[]
}) {
  const [style, setStyle] = React.useState<Style>("stroke")
  const [corners, setCorners] = React.useState<Corners>("regular")

  return (
    <div className="rounded-lg bg-muted p-2">
      <div className="rounded-md bg-background p-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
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

        <div className="mt-2 rounded-sm bg-muted px-3 py-6 sm:py-10">
          <div className="mx-auto max-w-md rounded-lg bg-background p-2 shadow-sm">
            <p className="px-3 pt-2 pb-2.5 text-sm font-semibold">{title}</p>
            <ul>
              {rows.map((row) => (
                <li
                  key={row.icon}
                  className="flex h-11 items-center gap-3 border-t px-3"
                >
                  <Glyph
                    art={artOf(row, style, corners) ?? row.art.stroke!}
                    size={20}
                    stroke={2}
                    className="shrink-0"
                  />
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {row.label}
                  </span>
                  {row.value && (
                    <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                      {row.value}
                    </span>
                  )}
                  {row.on !== undefined && <PhoneToggleFace on={row.on} />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
