"use client"

import * as React from "react"

import { BrowseAll } from "@/components/browse-all"
import {
  CORNERS,
  Glyph,
  STYLES,
  artOf,
  type Corners,
  type Style,
} from "@/components/glyph"
import { Check, Copy } from "@/components/icons"
import { Segmented, SegmentedItem } from "@/components/segmented"
import { Button } from "@/components/ui/button"
import {
  REACT_NATIVE_PACKAGE,
  REACT_PACKAGE,
  componentName,
  importPath,
} from "@/lib/icon-code"
import { track } from "@/lib/analytics"
import type { Icon } from "@/lib/icons"
import { cn } from "@/lib/utils"

export type PlaygroundIcon = Pick<Icon, "name" | "art" | "sharp">

const STYLE_LABELS: Record<Style, string> = {
  stroke: "Stroke",
  "two-tone": "Two-tone",
  duotone: "Duotone",
  fill: "Fill",
}

/** React Native has no text colour to inherit, so there the colour is a prop
    and the card has to show it working. */
const COLORS = [
  { label: "Blue", value: "#2563eb" },
  { label: "Green", value: "#16a34a" },
  { label: "Orange", value: "#ea580c" },
  { label: "Pink", value: "#db2777" },
] as const

/**
 * The set as it is used in code: change the style or the corners, or press an
 * icon, and the import under it changes with the drawings.
 *
 * It replaced a grid of forty-four links, a row of four cameras and a block of
 * eight import lines on `/react-icons`, which were three sections saying what
 * this says once.
 */
export function IconPlayground({
  icons,
  total,
  platform,
}: {
  icons: PlaygroundIcon[]
  /** How many the set has, for the link out of the card. */
  total: number
  platform: "react" | "react-native"
}) {
  const native = platform === "react-native"
  const [style, setStyle] = React.useState<Style>("stroke")
  const [corners, setCorners] = React.useState<Corners>("regular")
  const [name, setName] = React.useState(icons[0]!.name)
  const [color, setColor] = React.useState<string>(COLORS[0].value)
  const [copied, setCopied] = React.useState(false)

  const component = componentName(name)
  const path = importPath(
    style,
    corners,
    native ? REACT_NATIVE_PACKAGE : REACT_PACKAGE
  )
  // Each native import names one icon's own file, because Metro would otherwise
  // bundle the whole style. The card should not hand out the costly line.
  const code =
    `import { ${component} } from "${native ? `${path}/icons/${name}` : path}"\n\n` +
    (native
      ? `<${component} size={24} color="${color}" />`
      : `<${component} className="size-6" />`)

  // The grid opens on what the card is showing. Nothing is added for rounded
  // stroke, so the link a crawler reads is the plain address.
  const query = new URLSearchParams()
  if (style !== "stroke") query.set("style", style)
  if (corners === "sharp") query.set("corners", corners)
  const all = query.size ? `/icons?${query}` : "/icons"

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
      track("install_copy", { manager: "npm", target: `${platform}-example` })
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-lg bg-muted p-2">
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

        <div
          role="group"
          aria-label="Icon"
          className="grid grid-cols-6 gap-1 py-3 sm:grid-cols-9"
          style={native ? { color } : undefined}
        >
          {icons.map((icon) => {
            const art = artOf(icon, style, corners)
            if (!art) return null

            return (
              <button
                key={icon.name}
                type="button"
                aria-pressed={icon.name === name}
                aria-label={icon.name}
                onClick={() => setName(icon.name)}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-md transition-colors",
                  icon.name === name ? "bg-muted" : "hover:bg-muted/60"
                )}
              >
                <Glyph art={art} size={28} stroke={2} />
              </button>
            )
          })}
        </div>

        {native && (
          <div
            role="group"
            aria-label="Colour"
            className="flex items-center justify-center gap-1 pb-3"
          >
            {COLORS.map((entry) => (
              <button
                key={entry.value}
                type="button"
                aria-pressed={entry.value === color}
                aria-label={entry.label}
                onClick={() => setColor(entry.value)}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full transition-colors",
                  entry.value === color ? "bg-muted" : "hover:bg-muted/60"
                )}
              >
                <span
                  className="size-4 rounded-full"
                  style={{ background: entry.value }}
                />
              </button>
            ))}
          </div>
        )}

        <div className="flex items-start gap-2 rounded-sm bg-muted p-1 pl-3">
          <pre className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-[13px] leading-relaxed">
            <code>{code}</code>
          </pre>
          <Button
            size="icon"
            variant="ghost"
            onClick={copy}
            aria-label={`Copy the ${component} example`}
            className="hover:bg-muted-hover"
          >
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
      </div>
      <BrowseAll total={total} href={all} />
    </div>
  )
}
