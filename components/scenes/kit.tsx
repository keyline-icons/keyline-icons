import type { CSSProperties, ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * The parts every category's app mock-up is built from.
 *
 * One kit and 41 screens: type, greys, corners, shadow and icon weight never
 * change, and what the screen is built around always does. The first version
 * was one list with the words swapped, and "you can't use one random list group
 * for all" was the answer to it (Zafar, 20 Dec 2026).
 *
 * Colour comes from what is on the screen, a red heart or an amber lamp, and
 * from nowhere else. One thing on a screen is raised, the rest is flat.
 */
export type DrawIcon = (
  /** Any icon in the set. One that is not there fails the build. */
  name: string,
  size?: number,
  className?: string,
  /** Switched on, so it goes solid whatever the style. */
  on?: boolean
) => ReactNode

export type Scene = {
  /** What the picture shows, for anyone who cannot see it. */
  alt: string
  draw: (i: DrawIcon) => ReactNode
}

export const range = (n: number) => Array.from({ length: n }, (_, k) => k)

/** A smooth line through points, as an SVG path. */
export function curve(points: readonly (readonly [number, number])[]): string {
  const at = (k: number) => points[Math.min(points.length - 1, Math.max(0, k))]!
  const n = (v: number) => +v.toFixed(1)
  return points
    .map(([x, y], k) => {
      if (!k) return `M${n(x)} ${n(y)}`
      const [a, b, c, d] = [at(k - 2), at(k - 1), at(k), at(k + 1)]
      return `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (d[0] - b[0]) / 6)} ${n(c[1] - (d[1] - b[1]) / 6)} ${n(x)} ${n(y)}`
    })
    .join("")
}

/** The raised thing: a window, a card, a menu. */
export function Panel({
  className,
  children,
  style,
}: {
  className?: string
  children?: ReactNode
  style?: CSSProperties
}) {
  return (
    <div
      style={style}
      className={cn(
        "rounded-2xl bg-background shadow-[0_1px_2px_rgb(20_20_22/0.06),0_14px_36px_rgb(20_20_22/0.1)] dark:shadow-none dark:ring-1 dark:ring-white/10",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Centres one thing on the stage. */
export function Middle({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center p-4",
        className
      )}
    >
      {children}
    </div>
  )
}

/** A small heading in capitals, with whatever belongs at its far end. */
export function Caption({
  children,
  end,
  className,
}: {
  children: ReactNode
  end?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 font-mono text-[10.5px] tracking-wider text-muted-foreground uppercase",
        className
      )}
    >
      <span>{children}</span>
      {end && <span className="tracking-normal normal-case">{end}</span>}
    </div>
  )
}

/** A name over a detail. */
export function Two({
  title,
  sub,
  className,
}: {
  title: ReactNode
  sub?: ReactNode
  className?: string
}) {
  return (
    <span className={cn("block min-w-0 flex-1 leading-tight", className)}>
      <span className="flex items-center gap-1 truncate text-sm font-medium">
        {title}
      </span>
      {sub && (
        <span className="mt-0.5 block truncate text-xs text-muted-foreground">
          {sub}
        </span>
      )}
    </span>
  )
}

/** A square for one icon. */
export function Tile({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted",
        className
      )}
    >
      {children}
    </span>
  )
}

/** A button's face. One solid one to a screen. */
export function Press({
  solid,
  className,
  children,
}: {
  solid?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-lg px-3 text-[13px] font-medium whitespace-nowrap",
        solid ? "bg-foreground text-background" : "bg-muted",
        className
      )}
    >
      {children}
    </span>
  )
}

const TONES = {
  amber: "bg-sc-amber/20 text-sc-amber",
  green: "bg-sc-green/20 text-sc-green",
  blue: "bg-sc-blue/20 text-sc-blue",
  red: "bg-sc-red/20 text-sc-red",
  violet: "bg-sc-violet/20 text-sc-violet",
} as const

export type Tone = keyof typeof TONES

/** A person, by their first letter. */
export function Face({
  name,
  tone,
  className,
}: {
  name: string
  tone: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-sm font-medium",
        className
      )}
    >
      <span
        className={cn(
          "flex size-full items-center justify-center rounded-full",
          TONES[tone]
        )}
      >
        {name.charAt(0)}
      </span>
    </span>
  )
}

/** A part of a circle filled in, with something in the middle. */
export function Ring({
  value,
  size,
  width = 6,
  className,
  children,
}: {
  /** 0 to 1. */
  value: number
  size: number
  width?: number
  /** Sets the ink of the filled part. */
  className?: string
  children?: ReactNode
}) {
  const r = (size - width) / 2
  const round = 2 * Math.PI * r
  return (
    <span
      className="relative flex shrink-0 flex-col items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={width}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={width}
          strokeLinecap="round"
          strokeDasharray={`${+(round * value).toFixed(1)} ${+round.toFixed(1)}`}
          className={className}
        />
      </svg>
      {children}
    </span>
  )
}

/** A photo from `public/scenes`. Its credits are in that folder. */
export function Photo({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/scenes/${name}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      className={cn("size-full object-cover", className)}
    />
  )
}

/**
 * A drawing board 768 by 480, for a screen placed by coordinates. A phone shows
 * the middle of it, so what matters goes there.
 */
export function Board({ children }: { children: ReactNode }) {
  return (
    <div className="absolute top-0 left-1/2 h-120 w-192 -translate-x-1/2">
      {children}
    </div>
  )
}

/** The dots a canvas is drawn on. */
export function Dots() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle,var(--foreground)_1px,transparent_1.2px)] bg-size-[24px_24px] opacity-12" />
  )
}

/** A slider's face. */
export function Level({
  value,
  className,
}: {
  /** 0 to 100. */
  value: number
  /** Sets the ink of the filled part. */
  className?: string
}) {
  return (
    <span className="block h-1 min-w-0 flex-1 rounded-full bg-foreground/10">
      <span
        style={{ width: `${value}%` }}
        className={cn(
          "relative block h-full rounded-full bg-foreground",
          className
        )}
      >
        <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full bg-background shadow-sm ring-1 ring-foreground/25" />
      </span>
    </span>
  )
}

/** A full-size drawing behind the panels, 768 by 480 and cropped to fit. */
export function Backdrop({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <svg
      viewBox="0 0 768 480"
      preserveAspectRatio="xMidYMid slice"
      className={cn("absolute inset-0 size-full", className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
