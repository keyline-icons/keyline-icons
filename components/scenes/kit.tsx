import { Fragment, type CSSProperties, type ReactNode } from "react"

import { PhoneShell } from "@/components/phone-shell"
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

/** The people on the screens who have a portrait in `public/scenes/people`. */
const PORTRAITS = ["Emil", "Ines", "Mara", "Otto", "Sol", "Yara"]

/** A person: the same face on every screen, or their first letter. */
export function Face({
  name,
  tone,
  className,
}: {
  name: string
  tone: Tone
  className?: string
}) {
  const first = name.split(" ")[0]!
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-sm font-medium",
        className
      )}
    >
      {PORTRAITS.includes(first) ? (
        <Photo
          name={`people/${first.toLowerCase()}`}
          className="rounded-full"
        />
      ) : (
        <span
          className={cn(
            "flex size-full items-center justify-center rounded-full",
            TONES[tone]
          )}
        >
          {name.charAt(0)}
        </span>
      )}
    </span>
  )
}

/** How far each colour is bent, and what keeps that colour alone. */
const FRINGE = [
  [96, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
  [80, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
  [64, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"],
] as const

/**
 * Liquid glass, for a screen whose ground is a photo.
 *
 * Three layers behind the content: the rim bends the picture, the middle only
 * softens it, and a line of light runs round the edge. Bending a backdrop works
 * in Chromium alone. Elsewhere that layer does nothing and the pane is clear
 * glass with the same light on it.
 */
export function Glass({
  bend,
  fringe,
  className,
  children,
}: {
  /**
   * A map in `public/scenes/bend`, and the size it was drawn for. The pane has
   * to be exactly that size on a full stage, or the picture behind it steps
   * where the map runs out. A narrower stage goes without.
   */
  bend?: readonly [map: string, width: number, height: number]
  /**
   * Splits the light at the rim into colours, for glass over thin pale lines.
   * The middle is left clear rather than soft, so the lines can be followed.
   */
  fringe?: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <div
      className={cn(
        "relative isolate rounded-[1.75rem] text-white shadow-[0_18px_50px_rgb(0_0_0/0.35)]",
        className
      )}
    >
      {bend && (
        <>
          <svg className="absolute size-0" aria-hidden="true">
            <filter
              id={`bend-${bend[0].split(".")[0]}`}
              x="0"
              y="0"
              width="1"
              height="1"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={`/scenes/bend/${bend[0]}`}
                width={bend[1]}
                height={bend[2]}
                preserveAspectRatio="none"
                result="bend"
              />
              {fringe ? (
                <>
                  {FRINGE.map(([scale, only], k) => (
                    <Fragment key={scale}>
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="bend"
                        scale={scale}
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                      <feColorMatrix values={only} result={`c${k}`} />
                    </Fragment>
                  ))}
                  <feBlend in="c0" in2="c1" mode="screen" result="c3" />
                  <feBlend in="c3" in2="c2" mode="screen" />
                </>
              ) : (
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="bend"
                  scale="90"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              )}
            </filter>
          </svg>
          <span
            data-glass="bend"
            style={{ backdropFilter: `url(#bend-${bend[0].split(".")[0]})` }}
            className="absolute inset-0 -z-10 rounded-[inherit] @max-3xl:hidden"
          />
        </>
      )}
      <span
        data-glass="body"
        className={cn(
          "absolute -z-10 rounded-[inherit]",
          fringe
            ? "inset-0 bg-black/55"
            : "bg-[#0b1020]/30 backdrop-blur-[7px] backdrop-saturate-150",
          !fringe && (bend ? "inset-2.5 blur-[3px]" : "inset-0")
        )}
      />
      <span className="glass-rim" />
      {children}
    </div>
  )
}

/** An iPhone, 378 by 766, with the time already on it. */
export function Phone({
  status,
  className,
  children,
}: {
  /** Its signal and battery, asked for by the screen it is drawn on. */
  status: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "absolute rounded-[3.3rem] shadow-[0_24px_60px_rgb(20_20_22/0.22)]",
        className
      )}
    >
      <PhoneShell>
        <div className="relative h-185 w-88 overflow-hidden rounded-[2.6rem] bg-background">
          <span className="absolute top-2.5 left-1/2 z-10 h-6.5 w-22 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex h-13 items-center justify-between px-7 pt-1 text-[15px] font-semibold">
            9:41
            <span className="flex items-center gap-1.5">{status}</span>
          </div>
          {children}
        </div>
      </PhoneShell>
    </div>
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

/**
 * A drawing from `public/scenes` with live marks set on it, both in the stage's
 * own pixels: 768 by 480, and 60 more above and below that only a phone shows.
 * A phone gets it at four fifths, moved so that `focus` is in the middle.
 */
export function Drawn({
  name,
  focus,
  children,
}: {
  name: string
  /** Across the stage, 0 to 768. */
  focus: number
  children: ReactNode
}) {
  return (
    <div className="absolute inset-0 bg-[#0a0a0b]">
      <div
        style={{ "--shift": `${(384 - focus) * 0.8}px` } as CSSProperties}
        className="absolute top-1/2 left-1/2 h-150 w-200 -translate-1/2 @max-xl:translate-x-[calc(-50%+var(--shift))] @max-xl:scale-80"
      >
        <Photo name={name} />
        <svg
          viewBox="-16 -60 800 600"
          className="absolute inset-0 size-full text-white"
          aria-hidden="true"
        >
          {children}
        </svg>
      </div>
    </div>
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
