import type { ComponentType } from "react"

import {
  BookingLogo,
  CameraLogo,
  CodexLogo,
  FigmaLogo,
  FlightyLogo,
  GmailLogo,
  GoogleMapsLogo,
  InstagramLogo,
  PhotoshopLogo,
  SpotifyLogo,
  TelegramLogo,
  WhatsAppLogo,
  YouTubeLogo,
} from "@/components/brand-logos"
import { AppFold } from "@/components/apps/app-fold"
import { AppGlass } from "@/components/apps/app-glass"
import { AppTile } from "@/components/apps/app-tile"
import { CODEX } from "@/components/apps/codex"
import type { AppScene } from "@/components/apps/kit"
import { DESKTOP } from "@/components/apps/desktop"
import { IconRow } from "@/components/apps/icon-row"
import { MORE_DESKTOP } from "@/components/apps/more-desktop"
import { MORE_PHONES } from "@/components/apps/more-phones"
import { PHONES } from "@/components/apps/phones"
import { PHOTOSHOP } from "@/components/apps/photoshop"
import type { IconArt } from "@/components/glyph"
import { LookStage, SceneIcon } from "@/components/icon-scene"
import type { DrawIcon, Scene } from "@/components/scenes/kit"
import { iconHref } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type App = AppScene & {
  slug: string
  name: string
  /** What the app is for, or the screen it is open on. No two share one. */
  kind: string
  Logo: ComponentType<{ className?: string }>
}

const app = (
  slug: string,
  name: string,
  kind: string,
  Logo: App["Logo"],
  scene: AppScene
): App => ({ slug, name, kind, Logo, ...scene })

/**
 * The page top to bottom. A row of one is a desktop window, a row of three is
 * three phones, which stack below `lg`.
 */
const ROWS: readonly (readonly App[])[] = [
  [app("youtube", "YouTube", "Video", YouTubeLogo, DESKTOP.youtube)],
  [
    app("whatsapp", "WhatsApp", "Messages", WhatsAppLogo, PHONES.whatsapp),
    app("instagram", "Instagram", "Social", InstagramLogo, PHONES.instagram),
    app("google-maps", "Google Maps", "Maps", GoogleMapsLogo, PHONES.maps),
  ],
  [app("booking", "Booking.com", "Travel", BookingLogo, DESKTOP.booking)],
  [app("photoshop", "Photoshop", "Photo editing", PhotoshopLogo, PHOTOSHOP)],
  [app("spotify", "Spotify", "Music", SpotifyLogo, DESKTOP.spotify)],
  [
    app("telegram", "Telegram", "Settings", TelegramLogo, MORE_PHONES.telegram),
    app("camera", "Camera", "Photos", CameraLogo, MORE_PHONES.camera),
    app("flighty", "Flighty", "Flights", FlightyLogo, MORE_PHONES.flighty),
  ],
  [app("figma", "Figma", "Design", FigmaLogo, MORE_DESKTOP.figma)],
  [app("codex", "Codex", "Coding", CodexLogo, CODEX)],
  [app("gmail", "Gmail", "Email", GmailLogo, MORE_DESKTOP.gmail)],
]

const APPS = ROWS.flat()

export const APP_COUNT = APPS.length

/** The two apps on the homepage: one desktop, one phone, both in either theme. */
const HOME = { window: "youtube", phone: "google-maps" } as const

/** Every icon a drawing asks for, repeats and all. */
function asked(draw: Scene["draw"]): string[] {
  const names: string[] = []
  draw((name) => void names.push(name))
  return names
}

/** The names an app draws, each once, less the ones only its frame draws. */
function namesIn(one: App): string[] {
  const names = asked(one.draw)
  for (const name of one.frame ? asked(one.frame) : [])
    names.splice(names.indexOf(name), 1)
  return [...new Set(names)]
}

/** How many different icons the page's screens use between them. */
export const appIconCount = () => new Set(APPS.flatMap(namesIn)).size

/** Every icon the page draws, frames and all, for the file of their styles. */
export const appIconNames = () => [
  ...new Set(APPS.flatMap((one) => asked(one.draw))),
]

/**
 * A screen drawer and the icons it has handed out so far, for one `LookStage`.
 *
 * The apps are rebuilt, not screenshotted: the icons stay live under one
 * switch, and none of the companies' own drawings are in the repo. A name that
 * is not an icon stops the build, as on the category pages.
 *
 * Only what is on screen first is sent with the page: the rounded stroke, and
 * the solid of the few drawn solid. Every look of every icon made the page
 * 2 MB of HTML, so the rest is a file, `appsFile` in `lib/icon-treatments.ts`.
 */
function drawer(all: readonly Icon[]) {
  const byName = new Map(all.map((icon) => [icon.name, icon]))
  const icons: Record<string, IconArt> = {}

  const screen = (one: App) => {
    const draw: DrawIcon = (name, size = 20, className, on) => {
      const icon = byName.get(name)
      if (!icon)
        throw new Error(`The ${one.name} screen draws "${name}", not an icon.`)
      const sent = (icons[name] ??= { art: { stroke: icon.art.stroke } })
      if (on) sent.art.fill = icon.art.fill
      return <SceneIcon name={name} size={size} className={className} on={on} />
    }
    return (
      <div role="img" data-nosnippet="" aria-label={one.alt}>
        {one.draw(draw)}
      </div>
    )
  }

  return { icons, screen }
}

/** Every app's icon behind ribbed glass, each a link to its screen on the page. */
export function AppLinks({ className }: { className?: string }) {
  return (
    <AppGlass
      className={className}
      links={APPS.map(({ slug, name, Logo }) => ({
        slug,
        name,
        tile: <AppTile slug={slug} Logo={Logo} />,
      }))}
    />
  )
}

/** One app's icon turning into the next, for the homepage. */
export function AppTeaser({ className }: { className?: string }) {
  return (
    <AppFold
      className={className}
      links={APPS.map(({ slug, name, kind, Logo }) => ({
        slug,
        name,
        kind,
        tile: <AppTile slug={slug} Logo={Logo} />,
      }))}
    />
  )
}

/**
 * The homepage's share of the page: a window with a phone in front of it, cut
 * off by the stage's foot. Below `md` there is room for the phone alone.
 */
export function EverydayAppsPreview({
  all,
  rest,
}: {
  all: readonly Icon[]
  /** Where the other looks are: `appsHref()`. */
  rest: string
}) {
  const { icons, screen } = drawer(all)
  const find = (slug: string) => APPS.find((one) => one.slug === slug)!
  const wide = screen(find(HOME.window))
  const phone = screen(find(HOME.phone))

  return (
    <LookStage icons={icons} rest={rest}>
      <div className="relative mt-4 h-150 overflow-hidden rounded-xl bg-muted min-[90rem]:h-170">
        <div className="absolute top-8 left-8 hidden w-[calc(100%-8rem)] md:block">
          {wide}
        </div>
        <div className="absolute top-8 left-1/2 -translate-x-1/2 md:top-20 md:right-8 md:left-auto md:translate-x-0">
          {phone}
        </div>
      </div>
    </LookStage>
  )
}

/** Apps everyone knows, with this set's icons in place of their own. */
export function EverydayApps({
  all,
  rest,
}: {
  all: readonly Icon[]
  /** Where the other looks are: `appsHref()`. */
  rest: string
}) {
  const { icons, screen } = drawer(all)

  const block = (one: App, phone?: boolean) => (
    // `min-w-0`: in the phones' grid the drawn phone's fixed width otherwise
    // sets the column, and the page came out 350 wide on a 320 phone.
    <section key={one.slug} id={one.slug} className="min-w-0 scroll-mt-32">
      <h2
        className={cn(
          "flex items-center justify-center font-semibold tracking-tight",
          phone ? "gap-2 text-xl" : "gap-2.5 text-2xl sm:text-3xl"
        )}
      >
        <one.Logo className={phone ? "size-6" : "size-8"} />
        {one.name}
      </h2>
      <p className="mt-1 text-center text-sm text-muted-foreground">
        {one.kind}
      </p>
      <div
        className={cn(
          "overflow-x-auto rounded-xl bg-muted",
          phone ? "mt-4 px-3 py-6" : "mt-5 p-4 sm:p-8"
        )}
      >
        {/* A drawn phone is wider than its card on screens under 375, and again
            just past `lg`, where three first stand in a row. */}
        <div
          className={
            phone
              ? "mx-auto w-fit max-[375px]:[zoom:0.95] max-[360px]:[zoom:0.81] lg:max-[68rem]:[zoom:0.94]"
              : "min-w-240 max-sm:[zoom:0.72]"
          }
        >
          {screen(one)}
        </div>
      </div>
      <IconRow
        label={`Icons in ${one.name}`}
        links={namesIn(one).map((name) => [name, iconHref(name)])}
      />
    </section>
  )

  const drawn = ROWS.map((row) =>
    row.length === 1 ? (
      block(row[0]!)
    ) : (
      <div key={row[0]!.slug} className="grid gap-x-4 gap-y-16 lg:grid-cols-3">
        {row.map((one) => block(one, true))}
      </div>
    )
  )

  return (
    <LookStage
      icons={icons}
      rest={rest}
      switchesClassName="sticky top-13 z-10 bg-background py-3 lg:top-17"
    >
      <div className="mt-8 space-y-20">{drawn}</div>
    </LookStage>
  )
}
