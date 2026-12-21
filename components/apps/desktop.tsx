import { YouTubeLogo } from "@/components/brand-logos"
import {
  type AppScene,
  AppWindow,
  BrowserWindow,
  browserBar,
  Lights,
  Person,
  Shot,
} from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ YouTube */

const YT_SIDE: readonly (readonly [
  string,
  readonly (readonly [string, string])[],
])[] = [
  [
    "You",
    [
      ["square-user", "Your channel"],
      ["history", "History"],
      ["list-video", "Playlists"],
      ["clock", "Watch later"],
      ["thumbs-up", "Liked videos"],
      ["square-play", "Your videos"],
      ["download", "Downloads"],
    ],
  ],
  [
    "Explore",
    [
      ["music-note", "Music"],
      ["clapperboard", "Movies"],
      ["broadcast", "Live"],
      ["gamepad", "Gaming"],
      ["trophy", "Sports"],
      ["podcast", "Podcasts"],
    ],
  ],
]

/** The home feed: videos, and mixes, which stand on a stack of their own. */
const YT_VIDEOS: readonly {
  shot: string
  title: string
  by: string
  /** Left out for a mix, which has no channel and no length. */
  video?: {
    who: "otto" | "ines" | "emil" | "mara"
    seen: string
    ago: string
    time: string
    checked?: boolean
    /** Written on the thumbnail by whoever made it. */
    word?: string
    /** How far through it was left. */
    watched?: string
  }
  /** The stack behind a mix, in the thumbnail's own colour. */
  stack?: string
}[] = [
  {
    shot: "cinema",
    title: "Mix - Theatre organ nights, live from an empty hall",
    by: "Sol Restores and more",
    stack: "#7d8fb8",
  },
  {
    shot: "crossing",
    title: "The last car ferry of the winter, start to finish",
    by: "Slow Crossings",
    video: { who: "otto", seen: "418K", ago: "2d ago", time: "24:18" },
  },
  {
    shot: "storm",
    title: "Chasing one storm cell for nine hours",
    by: "Emil Chases",
    video: {
      who: "emil",
      seen: "3.4M",
      ago: "1mo ago",
      time: "41:37",
      checked: true,
      watched: "24%",
    },
  },
  {
    shot: "croissant",
    title: "81 layers: a croissant that shatters properly",
    by: "Ines Bakes",
    video: {
      who: "ines",
      seen: "1.2M",
      ago: "3w ago",
      time: "16:02",
      checked: true,
      word: "81 LAYERS",
    },
  },
  {
    shot: "philodendron",
    title: "Mix - Quiet music for watering the plants",
    by: "Yara Grows and more",
    stack: "#8fae95",
  },
  {
    shot: "armchair",
    title: "A £15 armchair, rescued in one weekend",
    by: "Mara Makes",
    video: {
      who: "mara",
      seen: "870K",
      ago: "6d ago",
      time: "12:40",
      word: "£15 FIND",
    },
  },
]

const ytRow = (i: DrawIcon, icon: string, label: string, on?: boolean) => (
  <span
    key={label}
    className={cn(
      "flex h-9 items-center gap-5 rounded-lg px-3",
      on && "bg-black/5 font-medium dark:bg-white/10"
    )}
  >
    {i(icon, 21, undefined, on)}
    {label}
  </span>
)

function youtube(i: DrawIcon) {
  return (
    <BrowserWindow bar={browserBar(i, "youtube.com")}>
      <div className="h-full bg-white text-[13px] text-[#0f0f0f] dark:bg-[#0f0f0f] dark:text-[#f1f1f1]">
        <div className="flex h-14 items-center px-4">
          <span className="flex w-52 items-center gap-4">
            {i("menu", 22)}
            <span className="flex items-center gap-1">
              <YouTubeLogo className="h-5 w-7" />
              <span className="text-[19px] font-semibold tracking-[-0.07em]">
                YouTube
              </span>
            </span>
          </span>
          <span className="flex flex-1 items-center justify-center">
            <span className="flex h-9 w-84 items-center rounded-l-full border border-[#ccc] pl-4 text-[15px] text-[#717171] min-[90rem]:w-120 dark:border-[#303030] dark:text-[#888]">
              Search
            </span>
            <span className="flex h-9 w-15 items-center justify-center rounded-r-full border border-l-0 border-[#d3d3d3] bg-[#f8f8f8] dark:border-[#303030] dark:bg-[#222]">
              {i("search", 20)}
            </span>
            <span className="ml-3 flex size-9 items-center justify-center rounded-full bg-black/5 dark:bg-[#222]">
              {i("mic", 20)}
            </span>
          </span>
          <span className="flex items-center gap-4 pl-4">
            <span className="flex h-9 items-center gap-1.5 rounded-full bg-black/5 pr-4 pl-3 text-sm font-medium dark:bg-[#222]">
              {i("plus", 20)}
              Create
            </span>
            {i("bell", 22)}
            <Person name="yara" className="size-8" />
          </span>
        </div>

        <div className="flex">
          <div className="w-50 shrink-0 px-3 text-[13px] min-[90rem]:w-56">
            {ytRow(i, "house", "Home", true)}
            {ytRow(i, "zap", "Shorts")}
            <div className="mt-2.5 border-t border-black/10 pt-2.5 dark:border-white/20">
              <span className="flex h-9 items-center gap-1.5 px-3 text-[15px] font-medium">
                Subscriptions
                {i("chevron-right", 15)}
              </span>
              {(
                [
                  ["ines", "Ines Bakes"],
                  ["sol", "Sol Restores"],
                ] as const
              ).map(([who, name]) => (
                <span key={who} className="flex h-9 items-center gap-5 px-3">
                  <Person name={who} className="size-5.5" />
                  {name}
                </span>
              ))}
            </div>
            {YT_SIDE.map(([head, rows]) => (
              <div
                key={head}
                className="mt-2.5 border-t border-black/10 pt-2.5 dark:border-white/20"
              >
                <span className="flex h-9 items-center gap-1.5 px-3 text-[15px] font-medium">
                  {head} {head === "You" && i("chevron-right", 15)}{" "}
                </span>{" "}
                {rows.map(([icon, label]) => ytRow(i, icon, label))}
              </div>
            ))}
          </div>

          <div className="min-w-0 flex-1 pr-6 pl-3">
            <div className="relative flex h-10 items-center gap-2.5 overflow-hidden text-[13px] font-medium whitespace-nowrap">
              {[
                "Custom feed",
                "All",
                "Music",
                "Mixes",
                "Podcasts",
                "Baking",
                "Weather",
                "Restoration",
                "Houseplants",
                "Ferries",
                "Slow travel",
                "Cinema",
                "Wildlife",
                "Soundtracks",
              ].map((chip, k) => (
                <span
                  key={chip}
                  className={cn(
                    "flex h-8 items-center gap-1.5 rounded-lg px-3",
                    k === 1
                      ? "bg-[#0f0f0f] text-white dark:bg-[#f1f1f1] dark:text-[#0f0f0f]"
                      : "bg-black/5 dark:bg-white/10"
                  )}
                >
                  {!k && i("plus", 17, "-ml-1")}
                  {chip}
                </span>
              ))}
              <span className="absolute inset-y-0 right-0 flex items-center bg-linear-to-r from-white/0 to-white to-50% pl-12 dark:from-[#0f0f0f]/0 dark:to-[#0f0f0f]">
                {i("chevron-right", 20)}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-x-4 gap-y-8">
              {YT_VIDEOS.map(({ shot, title, by, video, stack }) => (
                <div key={shot} className="relative">
                  {stack && (
                    <>
                      <span
                        style={{ background: stack }}
                        className="absolute inset-x-4 -top-1.75 h-4 rounded-t-xl opacity-50"
                      />
                      <span
                        style={{ background: stack }}
                        className="absolute inset-x-2 -top-1 h-4 rounded-t-xl border-t border-white dark:border-[#0f0f0f]"
                      />
                    </>
                  )}
                  <div
                    className={cn(
                      "relative aspect-video overflow-hidden rounded-xl",
                      stack && "ring-1 ring-white dark:ring-[#0f0f0f]"
                    )}
                  >
                    <Shot name={shot} />
                    {video?.word && (
                      <span className="absolute top-2.5 left-3 text-[19px] leading-none font-black tracking-tight text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.45)]">
                        {video.word}
                      </span>
                    )}
                    <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded bg-black/65 px-1.25 text-[11px] leading-4.5 font-medium text-white">
                      {!video && i("list-video", 12)}
                      {video ? video.time : "Mix"}
                    </span>
                    {video?.watched && (
                      <span className="absolute inset-x-0 bottom-0 h-1 bg-white/45">
                        <span
                          style={{ width: video.watched }}
                          className="block h-full bg-[#ff0033]"
                        />
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 flex gap-2.5">
                    {video && <Person name={video.who} className="size-9" />}
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 text-sm leading-5 font-medium">
                        {title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs leading-4.5 whitespace-nowrap text-[#606060] dark:text-[#aaa]">
                        <span className="truncate">{by}</span>
                        {video?.checked &&
                          i("circle-check", 13, "shrink-0", true)}
                        {video ? (
                          <>
                            <span className="ml-1 flex items-center gap-0.5">
                              {i("play", 11)}
                              {video.seen}
                            </span>
                            <span className="ml-1">{video.ago}</span>
                          </>
                        ) : (
                          <span className="ml-1">Playlist</span>
                        )}
                      </span>
                    </span>
                    {i("more-vertical", 18, "shrink-0")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserWindow>
  )
}

/* -------------------------------------------------------------- Booking.com */

/** The site's own column, 1,100 at most, inside whatever window it is in. */
const BK_COLUMN = "mx-auto w-full max-w-295 px-10"

const BK_TABS = [
  ["bed-double", "Stays"],
  ["plane", "Flights"],
  ["car-front", "Car rental"],
  ["ferris-wheel", "Activities"],
  ["car-taxi-front", "Transfers"],
] as const

const BK_RECENT = [
  { place: "Paris", when: "Fri 12 Feb to Sun 14 Feb", shot: "tower" },
  { place: "Oban", when: "Fri 15 Jan to Mon 18 Jan" },
] as const

const BK_OFFERS = [
  {
    kind: "Late Escape Deal",
    head: "15% or more off end-of-year stays",
    text: "Get away for less before the year is out. Book by 7 January 2027.",
    shot: "stay-plants",
  },
  {
    kind: "Early 2027 Deals",
    head: "15% or more off stays",
    text: "Book for less now, and stay from 1 January until 1 April 2027.",
    shot: "stay-arch",
  },
] as const

/** The site's language, which Booking.com shows as a round flag. */
const bkFlag = (
  <svg viewBox="0 0 60 60" className="size-6 rounded-full" aria-hidden="true">
    <path fill="#012169" d="M0 0h60v60H0z" />
    <path stroke="#fff" strokeWidth="11" d="m0 0 60 60M60 0 0 60" />
    <path stroke="#c8102e" strokeWidth="4" d="m0 0 60 60M60 0 0 60" />
    <path stroke="#fff" strokeWidth="18" d="M30 0v60M0 30h60" />
    <path stroke="#c8102e" strokeWidth="10" d="M30 0v60M0 30h60" />
  </svg>
)

/** What a search field asks for, over what is in it. */
const bkField = (label: string, value: string, className?: string) => (
  <span className={cn("leading-tight", className)}>
    <span className="block text-[11px] text-[#595959]">{label}</span>
    <span className="font-medium">{value}</span>
  </span>
)

function booking(i: DrawIcon) {
  const field = "flex h-13 items-center gap-2.5 rounded bg-white px-3"
  const grey = "text-[#595959]"
  const head = "text-[21px] leading-7 font-bold tracking-[-0.01em]"
  return (
    <BrowserWindow bar={browserBar(i, "booking.com", true)} light>
      <div className="text-[13px] text-[#1a1a1a]">
        <div className="h-57 bg-[#003b95] text-white min-[90rem]:h-72">
          <div className={BK_COLUMN}>
            <div className="flex h-14 items-center gap-6 text-sm font-medium">
              <span className="mr-auto text-[21px] font-bold tracking-[-0.03em]">
                Booking.com
              </span>
              EUR
              {bkFlag}
              {i("circle-question", 22)}
              List your property
              <span className="flex items-center gap-2 text-[13px]">
                <Person name="mara" className="size-8 ring-2 ring-[#ffb700]" />
                <span className="leading-tight">
                  <span className="block font-semibold">Mara Lind</span>
                  <span className="block text-[11px] text-[#ffb700]">
                    Genius Level 1
                  </span>
                </span>
              </span>
            </div>
            <div className="-ml-4 flex items-center gap-1 text-sm">
              {BK_TABS.map(([icon, label], k) => (
                <span
                  key={label}
                  className={cn(
                    "flex h-10.5 items-center gap-2 rounded-full px-4 whitespace-nowrap",
                    !k && "border border-white bg-white/10"
                  )}
                >
                  {i(icon, 21)}
                  {label}
                </span>
              ))}
            </div>
            <div className="mt-6 text-[32px] leading-none font-bold tracking-[-0.02em] min-[90rem]:mt-11 min-[90rem]:text-[42px]">
              Find your next stay
            </div>
            <div className="mt-2.5 text-[15px] text-white/90 min-[90rem]:mt-3.5 min-[90rem]:text-xl">
              Search low prices on hotels, homes and much more...
            </div>
          </div>
        </div>

        <div className={BK_COLUMN}>
          <div className="relative -mt-7.5 flex gap-1 rounded-lg bg-[#ffb700] p-1 text-sm shadow-[0_2px_8px_rgb(0_0_0/0.16)]">
            <span className={cn(field, "flex-1")}>
              {i("bed-double", 24, grey)}
              {bkField("Enter destination", "Copenhagen", "flex-1")}
              {i("x", 17, grey)}
            </span>
            <span className={field}>
              {i("calendar-days", 24, grey)}
              {bkField("Select dates", "Fri 15 Jan to Mon 18 Jan")}
            </span>
            <span className={field}>
              {i("user", 24, grey)}
              {bkField("Select occupancy", "2 adults · 0 children · 1 room")}
              {i("chevron-down", 17, grey)}
            </span>
            <span className="flex h-13 items-center rounded bg-[#006ce4] px-7 text-[18px] font-medium text-white">
              Search
            </span>
          </div>
          <div className="mt-3 flex gap-5">
            {[
              "I'm looking for an entire home or apartment",
              "I'm travelling for work",
            ].map((label) => (
              <span key={label} className="flex items-center gap-1.5">
                {i("square", 19, "text-[#868686]")}
                {label}
              </span>
            ))}
          </div>

          <div className={cn(head, "mt-5")}>Your recent searches</div>
          <div className="mt-2.5 flex gap-4">
            {BK_RECENT.map((one) => (
              <div
                key={one.place}
                className="flex h-21 w-80 overflow-hidden rounded-lg shadow-[0_2px_8px_rgb(0_0_0/0.16)]"
              >
                <span className="relative flex w-18 items-center justify-center bg-[#f5f5f5] text-[#a2a2a2]">
                  {"shot" in one ? <Shot name={one.shot} /> : i("map", 40)}
                  <span className="absolute top-0 left-0 flex size-6 items-center justify-center rounded-br-md bg-white text-[#006ce4]">
                    {i("bed-double", 16)}
                  </span>
                </span>
                <span className={cn("flex flex-col gap-1 p-3 text-xs", grey)}>
                  <span className="text-sm leading-4 font-bold text-[#1a1a1a]">
                    {one.place}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {i("calendar", 15)}
                    {one.when}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {i("user", 15)}2 people
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className={cn(head, "mt-5")}>Offers</div>
          <div className={cn("text-sm", grey)}>
            Promotions, deals and special offers for you
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-4">
            {BK_OFFERS.map((one) => (
              <div
                key={one.kind}
                className="flex gap-4 rounded-lg border border-[#e7e7e7] p-3.5"
              >
                <span className="flex-1">
                  <span className="block text-xs">{one.kind}</span>
                  <span className="mt-1 block text-base leading-5 font-bold">
                    {one.head}
                  </span>
                  <span className="mt-1.5 block leading-4.5">{one.text}</span>
                </span>
                <span className="size-23 shrink-0 overflow-hidden rounded">
                  <Shot name={one.shot} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserWindow>
  )
}

/* ------------------------------------------------------------------ Spotify */

/** Three sleeves drawn rather than photographed, so no picture is used twice. */
const SLEEVES = {
  arcs: (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
      <path fill="#f1e4cf" d="M0 0h40v40H0z" />
      <circle cx="40" cy="40" r="32" fill="#e8743b" />
      <circle cx="40" cy="40" r="22" fill="#b23a2e" />
      <circle cx="40" cy="40" r="12" fill="#3c1f2b" />
    </svg>
  ),
  dunes: (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
      <path fill="#27324a" d="M0 0h40v40H0z" />
      <circle cx="28" cy="13" r="6" fill="#f3d9a4" />
      <path fill="#8d6a7d" d="M0 27c12-9 22 4 40-5v18H0z" />
      <path fill="#d08a63" d="M0 33c14-6 24 4 40-3v10H0z" />
    </svg>
  ),
  tiles: (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
      <path fill="#dfe7dc" d="M0 0h40v40H0z" />
      <path
        fill="#2f6b52"
        d="M0 0h20v20A20 20 0 0 1 0 0ZM20 20h20v20a20 20 0 0 1-20-20Z"
      />
      <path
        fill="#e2b13c"
        d="M40 0v20H20A20 20 0 0 1 40 0ZM20 40H0V20a20 20 0 0 1 20 20Z"
      />
    </svg>
  ),
} as const

type Cover = keyof typeof SLEEVES | "red-chair" | "rain" | "cactus"

const cover = (name: Cover) =>
  name in SLEEVES ? SLEEVES[name as keyof typeof SLEEVES] : <Shot name={name} />

/** The open album. The ones with a video say so before the band's name. */
const SP_TRACKS: readonly (readonly [
  song: string,
  plays: string,
  time: string,
  video?: boolean,
])[] = [
  ["Velvet Seat", "34,606,280", "3:42", true],
  ["Rain on Nylon", "16,892,469", "4:05", true],
  ["Half Past Orange", "103,954,906", "2:58"],
  ["Desert Post Office", "7,192,069", "5:11"],
  ["Small Green Thing", "25,956,224", "3:19", true],
  ["Parquet", "24,513,598", "3:37", true],
  ["Armrest", "6,046,571", "4:20", true],
  ["Storm Drain", "4,318,902", "2:46"],
  ["Last One Up", "9,770,415", "4:08"],
]

const SP_LIBRARY = [
  ["Slow Sunday", "red-chair"],
  ["Windowsill", "cactus"],
  ["Dune Radio", "dunes"],
  ["Focus, no words", "tiles"],
  ["Rain songs", "rain"],
  ["Orange things", "arcs"],
] as const satisfies readonly (readonly [string, Cover])[]

function spotify(i: DrawIcon) {
  const round =
    "flex items-center justify-center rounded-full bg-[#1f1f1f] text-white"
  const pinned = (name: string, sub: string, tile: React.ReactNode) => (
    <div className="flex items-center gap-2.5 rounded-md p-1.5">
      {tile}
      <span className="min-w-0 leading-snug">
        <span className="block truncate text-sm">{name}</span>
        <span className="flex items-center gap-1 text-xs text-[#b3b3b3]">
          {i("pin", 12, "shrink-0 text-[#1ed760]", true)}
          <span className="truncate">{sub}</span>
        </span>
      </span>
    </div>
  )
  const tile = "flex size-11 shrink-0 items-center justify-center rounded"
  return (
    <AppWindow className="flex flex-col bg-black text-[13px] text-white ring-white/10">
      <div className="flex h-15 shrink-0 items-center gap-4 px-4 text-[#b3b3b3]">
        <Lights />
        <span className="flex items-center gap-2 pl-2">
          {i("chevron-left", 20, "text-white")}
          {i("chevron-right", 20, "opacity-50")}
        </span>
        <span className="mx-auto flex items-center gap-2">
          <span className={cn(round, "size-10 text-[#b3b3b3]")}>
            {i("house", 21)}
          </span>
          <span className="flex h-10 w-90 items-center gap-3 rounded-full bg-[#1f1f1f] px-3.5 text-sm min-[90rem]:w-104">
            {i("search", 21)}
            <span className="flex-1">What do you want to play?</span>
            <span className="border-l border-white/25 pl-3">
              {i("archive", 20)}
            </span>
          </span>
        </span>
        {i("bell", 19)}
        {i("users", 19)}
        <span className="rounded-full bg-[#1f1f1f] p-1">
          <Person name="sol" className="size-7" />
        </span>
      </div>

      <div className="flex min-h-0 flex-1 gap-2 px-2">
        <div className="w-54 shrink-0 overflow-hidden rounded-lg bg-[#121212] p-3 min-[90rem]:w-72">
          <div className="flex items-center gap-2 px-1 text-sm font-bold">
            <span className="flex-1 whitespace-nowrap">Your Library</span>
            <span className={cn(round, "h-8 gap-1.5 pr-3.5 pl-2.5")}>
              {i("plus", 17)}
              Create
            </span>
            {i("fullscreen", 16, "text-[#b3b3b3] max-[90rem]:hidden")}
          </div>
          <div className="mt-4 flex gap-1.5 text-xs">
            {["Playlists", "Podcasts"].map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-[#2a2a2a] px-2.5 py-1.5"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#b3b3b3]">
            {i("search", 17)}
            <span className="flex items-center gap-1.5">
              Recents
              {i("list", 17)}
            </span>
          </div>
          <div className="mt-2 space-y-0.5">
            {pinned(
              "Liked Songs",
              "Playlist • Sol",
              <span
                className={cn(
                  tile,
                  "bg-[linear-gradient(135deg,#4a22e0,#c4e3d9)]"
                )}
              >
                {i("heart", 20, undefined, true)}
              </span>
            )}
            {pinned(
              "Your Episodes",
              "Playlist • Saved episodes",
              <span className={cn(tile, "bg-[#006450] text-[#1ed760]")}>
                {i("bookmark", 21, undefined, true)}
              </span>
            )}
            {SP_LIBRARY.map(([name, art]) => (
              <div
                key={name}
                className="flex items-center gap-2.5 rounded-md p-1.5"
              >
                <span className="size-11 shrink-0 overflow-hidden rounded">
                  {cover(art)}
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block truncate text-sm">{name}</span>
                  <span className="block truncate text-xs text-[#b3b3b3]">
                    Playlist • Sol
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden rounded-lg bg-[linear-gradient(#0b3a33_28%,#121212_50%)]">
          <div className="flex h-49 items-end gap-4 bg-[#0f7a68] px-5 pb-5 min-[90rem]:h-55">
            <span className="size-34 shrink-0 overflow-hidden rounded shadow-[0_8px_28px_rgb(0_0_0/0.5)] min-[90rem]:size-42">
              <Shot name="red-chair" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs">Album</span>
              <span className="mt-1 block text-[42px] leading-none font-black tracking-[-0.04em] whitespace-nowrap min-[90rem]:text-[64px]">
                Velvet Seat
              </span>
              <span className="mt-3.5 flex items-center gap-1.5 text-xs whitespace-nowrap">
                <span className="size-5 overflow-hidden rounded-full">
                  <Shot name="red-chair" />
                </span>
                <span className="font-bold">The Low Chairs</span>
                <span className="text-white/70">• 2024 • 9 songs, 34 min</span>
              </span>
            </span>
          </div>
          <div className="flex items-center gap-5 px-5 pt-4 pb-3 text-[#b3b3b3]">
            <span className="flex size-12 items-center justify-center rounded-full bg-[#1ed760] text-black">
              {i("play", 24, undefined, true)}
            </span>
            <span className="h-9 w-7 overflow-hidden rounded-md border-2 border-[#121212] ring-[1.5px] ring-[#b3b3b3]">
              <Shot name="red-chair" />
            </span>
            {i("shuffle", 25)}
            {i("circle-plus", 26)}
            {i("circle-arrow-down", 26)}
            {i("more-horizontal", 25)}
            <span className="ml-auto flex items-center gap-1.5 text-xs">
              List
              {i("list", 17)}
            </span>
          </div>
          <div className="mx-5 grid grid-cols-[1.25rem_1fr_7rem_5rem] items-center gap-3 border-b border-white/10 pr-5 pb-2 text-xs text-[#b3b3b3] min-[90rem]:grid-cols-[1.25rem_1fr_7rem_10rem]">
            <span className="text-center">#</span>
            <span>Title</span>
            <span className="text-right">Plays</span>
            <span className="flex justify-end">{i("clock", 16)}</span>
          </div>
          <div className="mt-2">
            {SP_TRACKS.map(([song, plays, time, video], k) => (
              <div
                key={song}
                className="mx-5 grid h-12.5 grid-cols-[1.25rem_1fr_7rem_5rem] items-center gap-3 pr-5 text-xs text-[#b3b3b3] tabular-nums min-[90rem]:grid-cols-[1.25rem_1fr_7rem_10rem]"
              >
                <span className="text-center text-sm">{k + 1}</span>
                <span className="min-w-0 leading-snug">
                  <span className="block truncate text-sm text-white">
                    {song}
                  </span>
                  <span className="flex items-center gap-1">
                    {video && i("square-play", 15)}
                    The Low Chairs
                  </span>
                </span>
                <span className="text-right">{plays}</span>
                <span className="text-right">{time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-50 shrink-0 overflow-hidden rounded-lg bg-[#121212] p-3.5 min-[90rem]:w-70">
          <span className="text-sm font-bold">On Repeat</span>
          <span className="mt-3.5 block aspect-square overflow-hidden rounded-lg">
            <Shot name="red-chair" />
          </span>
          <div className="mt-3 flex items-center gap-2.5 text-[#b3b3b3]">
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-lg font-bold text-white">
                Half Past Orange
              </span>
              <span className="block">The Low Chairs</span>
            </span>
            {i("x", 21, "max-[90rem]:hidden")}
            {i("circle-plus", 21)}
          </div>
          <div className="mt-4 rounded-lg bg-[#0f5a4d] p-3.5">
            <span className="text-xs font-bold">Lyrics preview</span>
            <span className="mt-2 block text-[17px] leading-6 font-bold text-white/80">
              Take the low chair by the door
              <span className="block opacity-60">I kept the lamp on</span>
            </span>
          </div>
          <span className="mt-4 block text-xs font-bold">
            Related music videos
          </span>
          <span className="mt-2.5 -mr-3.5 flex gap-2.5">
            {(["cinema", "rain"] as const).map((name) => (
              <span
                key={name}
                className="h-24 w-42 shrink-0 overflow-hidden rounded"
              >
                <Shot name={name} />
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="flex h-18 shrink-0 items-center px-4 text-[#b3b3b3]">
        <span className="flex w-64 items-center gap-3">
          <span className="size-12 overflow-hidden rounded">
            <Shot name="red-chair" />
          </span>
          <span className="mr-1 text-xs leading-snug">
            <span className="block text-sm text-white">Half Past Orange</span>
            The Low Chairs
          </span>
          {i("x", 17)}
          {i("circle-plus", 17)}
        </span>
        <span className="flex-1">
          <span className="flex items-center justify-center gap-5">
            {i("shuffle", 18)}
            {i("skip-back", 20, undefined, true)}
            <span className="flex size-8 items-center justify-center rounded-full bg-white text-black">
              {i("play", 18, undefined, true)}
            </span>
            {i("skip-forward", 20, undefined, true)}
            {i("repeat", 18)}
          </span>
          <span className="mt-1.5 flex items-center gap-2 text-[11px] tabular-nums">
            2:08
            <span className="h-1 flex-1 rounded-full bg-[#4d4d4d]">
              <span className="block h-full w-[72%] rounded-full bg-white" />
            </span>
            -0:50
          </span>
        </span>
        <span className="flex w-64 items-center justify-end gap-3">
          {i("mic", 17)}
          {i("queue", 17)}
          {i("monitor-speaker", 17)}
          {i("volume", 17)}
          <span className="h-1 w-16 rounded-full bg-[#4d4d4d]">
            <span className="block h-full w-11/12 rounded-full bg-white" />
          </span>
          {i("picture-in-picture", 17)}
          {i("maximize", 16)}
        </span>
      </div>
    </AppWindow>
  )
}

export const DESKTOP = {
  youtube: {
    alt: "The YouTube home page: a sidebar, a search bar and six videos",
    draw: youtube,
    frame: (i) => browserBar(i, ""),
  },
  booking: {
    alt: "The Booking.com home page: travel tabs, a search bar, recent searches and offers",
    draw: booking,
    frame: (i) => browserBar(i, ""),
  },
  spotify: {
    alt: "The Spotify desktop app: a library, an open album and the player",
    draw: spotify,
  },
} satisfies Record<string, AppScene>
