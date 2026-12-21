import type { ReactNode } from "react"

import { PhoneShell } from "@/components/phone-shell"
import type { DrawIcon, Scene } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/**
 * The frames the everyday apps stand in. The screens inside keep each app's own
 * layout and colours, so nothing here is shared between them but the hardware.
 */

export type AppScene = Scene & {
  /**
   * The icons the browser or the phone around it draws, which are not the
   * app's and stay out of the list under its screen.
   */
  frame?: (i: DrawIcon) => ReactNode
}

/** The app's own type, not the site's: each of these ships the system face. */
const SYSTEM = "font-[system-ui,-apple-system,Roboto,'Segoe_UI',sans-serif]"

/** A photo from `public/apps` or `public/scenes`. Each keeps its own credits. */
export function Shot({
  name,
  from = "apps",
  className,
}: {
  name: string
  from?: "apps" | "scenes"
  className?: string
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/${from}/${name}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      className={cn("size-full object-cover", className)}
    />
  )
}

/** One of the six portraits every screen on the site shares. */
export function Person({
  name,
  className,
}: {
  name: "emil" | "ines" | "mara" | "otto" | "sol" | "yara"
  className?: string
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`/scenes/people/${name}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  )
}

export function Lights() {
  return (
    <span className="flex shrink-0 gap-2">
      <span className="size-3 rounded-full bg-[#ff5f57]" />
      <span className="size-3 rounded-full bg-[#febc2e]" />
      <span className="size-3 rounded-full bg-[#28c840]" />
    </span>
  )
}

/**
 * As wide as the page gives it, 1,312 at most. Under 960 it stops shrinking and
 * its stage scrolls. The taller step, `90rem`, is where the page's own
 * container stops growing.
 */
const WINDOW =
  "h-160 w-full min-w-240 min-[90rem]:h-188 overflow-hidden rounded-xl shadow-[0_2px_4px_rgb(20_20_22/0.08),0_24px_56px_rgb(20_20_22/0.16)] ring-1"

/** A desktop app's window, which draws its own title bar. */
export function AppWindow({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn(WINDOW, SYSTEM, "relative", className)}>{children}</div>
  )
}

/**
 * A browser's own bar. Called, not rendered: the icons a screen asks for are
 * collected while it is drawn, and a component would ask too late.
 */
export const browserBar = (i: DrawIcon, address: string, light?: boolean) => (
  <div
    className={cn(
      "flex h-10 items-center gap-4 bg-[#e9eaed] px-4 text-[#5f6368]",
      !light && "dark:bg-[#26272b] dark:text-[#a3a6ad]"
    )}
  >
    <Lights />
    <span className="flex items-center gap-3">
      {i("arrow-left", 16)}
      {i("arrow-right", 16, "opacity-40")}
      {i("rotate-cw", 15)}
    </span>
    <span
      className={cn(
        "flex h-7 flex-1 items-center gap-2 rounded-full bg-white px-3 text-xs text-[#202124]",
        !light && "dark:bg-[#17181b] dark:text-[#e4e5e8]"
      )}
    >
      {i("lock", 13)}
      {address}
      {i("star", 14, "ml-auto")}
    </span>
    <span className="flex items-center gap-3">
      {i("plus", 16)}
      {i("more-vertical", 16)}
    </span>
  </div>
)

/** A site in a browser. Its bar takes 40 of the height. */
export function BrowserWindow({
  bar,
  light,
  children,
}: {
  bar: ReactNode
  /** For a site with no dark theme: its window stays light with it. */
  light?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        WINDOW,
        SYSTEM,
        "bg-white ring-black/10",
        !light && "dark:ring-white/15"
      )}
    >
      {bar}
      <div className="relative h-150 overflow-hidden min-[90rem]:h-178">
        {children}
      </div>
    </div>
  )
}

/** The right end of a phone's status bar. Called, for the same reason. */
export const phoneStatus = (i: DrawIcon) => (
  <>
    {i("signal", 16)}
    {i("wifi", 17)}
    {i("battery-full", 21)}
  </>
)

/**
 * An iPhone, drawn at its own 378 by 766 and shown at four fifths until the
 * page has room for it whole. `zoom` rather than a transform, so the page lays
 * out around the size it is drawn at. With no `status` the bar and the home line
 * both go, as they do in the iPhone's own Camera.
 *
 * `isolate` keeps the layers inside the phone. Without it the island and the
 * status bar stack against the page, and slide over the sticky switches.
 */
export function Handset({
  status,
  className,
  children,
}: {
  status?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <div className="isolate shrink-0 [zoom:0.8] rounded-[3.3rem] shadow-[0_24px_60px_rgb(20_20_22/0.22)] min-[90rem]:[zoom:1]">
      <PhoneShell>
        <div
          className={cn(
            SYSTEM,
            "relative h-185 w-88 overflow-hidden rounded-[2.6rem]",
            className
          )}
        >
          {children}
          <span className="absolute top-2.5 left-1/2 z-20 h-6.5 w-22 -translate-x-1/2 rounded-full bg-black" />
          {status && (
            <>
              <span className="absolute bottom-1.5 left-1/2 z-20 h-1.25 w-32 -translate-x-1/2 rounded-full bg-current" />
              <div className="absolute inset-x-0 top-0 z-10 flex h-13 items-center justify-between px-7 pt-1 text-[15px] font-semibold">
                9:41
                <span className="flex items-center gap-1.5">{status}</span>
              </div>
            </>
          )}
        </div>
      </PhoneShell>
    </div>
  )
}
