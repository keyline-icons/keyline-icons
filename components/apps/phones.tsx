import type { ReactNode } from "react"

import {
  type AppScene,
  Handset,
  Person,
  phoneStatus,
  Shot,
} from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* ----------------------------------------------------------------- WhatsApp */

const WA_CHATS: readonly {
  /** Left out for a group, which has an icon for a face. */
  who?: ReactNode
  name: string
  time: string
  /** The icon in front of the last message, and its ink. */
  lead?: readonly [icon: string, ink?: string]
  last: string
  unread?: number
  end?: string
}[] = [
  {
    who: <Person name="ines" className="size-13" />,
    name: "Ines",
    time: "9:38",
    last: "The oven is on. Bring the big tray!",
    unread: 2,
    end: "pin",
  },
  {
    name: "Glen Coe, Saturday",
    time: "9:12",
    lead: ["image"],
    last: "Emil: 4 photos",
    unread: 7,
    end: "bell-off",
  },
  {
    who: <Person name="otto" className="size-13" />,
    name: "Otto",
    time: "8:55",
    lead: ["double-check", "text-[#34b7f1]"],
    last: "Tickets sent, see you on deck",
  },
  {
    who: <Person name="mara" className="size-13" />,
    name: "Mara",
    time: "Yesterday",
    lead: ["mic", "text-[#1daa61]"],
    last: "0:42",
  },
  {
    who: <Person name="sol" className="size-13" />,
    name: "Sol",
    time: "Yesterday",
    lead: ["video"],
    last: "Missed video call",
  },
  {
    who: <Person name="emil" className="size-13" />,
    name: "Emil",
    time: "Friday",
    last: "Boots or trainers?",
  },
]

const WA_TABS = [
  ["circle-dashed", "Updates"],
  ["phone", "Calls"],
  ["users", "Contacts"],
  ["messages", "Chats"],
] as const

function whatsapp(i: DrawIcon) {
  const button =
    "flex size-10 items-center justify-center rounded-full bg-[#f4f4f2] dark:bg-[#1f2c33]"
  const quiet = "text-[#6b7378] dark:text-[#8d979d]"
  return (
    <Handset
      status={phoneStatus(i)}
      className="bg-white text-[#0a0a0a] dark:bg-[#0b1014] dark:text-[#e9edef]"
    >
      <div className="px-4 pt-14">
        <div className="flex items-center gap-2.5">
          <span className={cn(button, "mr-auto")}>
            {i("more-horizontal", 22)}
          </span>
          <span className={button}>{i("camera", 22, undefined, true)}</span>
          <span className="flex size-10 items-center justify-center rounded-full bg-[#1daa61] text-white">
            {i("plus", 23)}
          </span>
        </div>
        <div className="mt-2 text-[32px] leading-tight font-bold tracking-[-0.02em]">
          Chats
        </div>
        <div
          className={cn(
            "mt-2 flex h-10 items-center gap-2 rounded-full bg-[#f4f4f2] px-3.5 text-[16px] dark:bg-[#1f2c33]",
            quiet
          )}
        >
          {i("search", 19)}
          Search
        </div>
        <div className="mt-3 flex gap-1.5 text-[13.5px] font-medium">
          {["All", "Unread 2", "Favorites", "Groups"].map((chip, k) => (
            <span
              key={chip}
              className={cn(
                "flex h-8 items-center rounded-full border px-2.5 whitespace-nowrap",
                k
                  ? cn("border-black/10 dark:border-white/15", quiet)
                  : "border-transparent bg-[#d9fdd3] text-[#15603e] dark:bg-[#103629] dark:text-[#d9fdd3]"
              )}
            >
              {chip}
            </span>
          ))}
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/15">
            {i("plus", 16)}
          </span>
        </div>
        <div className="mt-3 flex h-10 items-center gap-7 pl-4 text-[15px] font-medium">
          {i("archive", 20, quiet)}
          Archived
          <span className={cn("ml-auto text-[13px]", quiet)}>3</span>
        </div>
        {WA_CHATS.map((chat) => (
          <div key={chat.name} className="flex h-17.5 items-center gap-3">
            {chat.who ?? (
              <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-[#d8ead9] text-[#1f6b3f] dark:bg-[#1c3a2a] dark:text-[#9ad7b0]">
                {i("tree-pine", 26)}
              </span>
            )}
            <span className="min-w-0 flex-1 border-t border-black/7 pt-2.5 pb-2 leading-snug dark:border-white/10">
              <span className="flex items-baseline justify-between">
                <span className="text-[16px] font-semibold">{chat.name}</span>
                <span
                  className={cn(
                    "text-[13px]",
                    chat.unread ? "text-[#1daa61]" : quiet
                  )}
                >
                  {chat.time}
                </span>
              </span>
              <span
                className={cn(
                  "mt-0.5 flex items-center gap-1 text-[14px]",
                  quiet
                )}
              >
                {chat.lead && i(chat.lead[0], 17, chat.lead[1])}
                <span className="min-w-0 flex-1 truncate">{chat.last}</span>
                {chat.end && i(chat.end, 16)}
                {chat.unread && (
                  <span className="ml-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1daa61] px-1.5 text-xs font-semibold text-white">
                    {chat.unread}
                  </span>
                )}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-4 flex h-16 items-center justify-around rounded-full bg-white px-1.5 text-[10.5px] font-medium shadow-[0_4px_24px_rgb(0_0_0/0.16)] dark:bg-[#1f2c33]">
        {WA_TABS.map(([icon, label]) => {
          const on = label === "Chats"
          return (
            <span
              key={label}
              className={cn(
                "relative flex h-13 min-w-15 flex-col items-center justify-center gap-0.5 rounded-full px-2",
                on && "bg-black/6 dark:bg-white/10"
              )}
            >
              {i(icon, 24, undefined, on)}
              {label}
              {on && (
                <span className="absolute top-0.5 right-1.5 flex size-4.5 items-center justify-center rounded-full bg-[#1daa61] text-[11px] font-semibold text-white">
                  2
                </span>
              )}
            </span>
          )
        })}
        <span className="flex h-13 min-w-13 flex-col items-center justify-center gap-0.5">
          <Person name="yara" className="size-6" />
          You
        </span>
      </div>
    </Handset>
  )
}

/* ---------------------------------------------------------------- Instagram */

const IG_ACTIONS = [
  ["heart", "48.2K"],
  ["message", "612"],
  ["repeat-2", "1,904"],
  ["send", "7,310"],
] as const

function instagram(i: DrawIcon) {
  return (
    <Handset status={phoneStatus(i)} className="bg-black text-white">
      <Shot name="tower" className="absolute inset-0" />
      <span className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(rgb(0_0_0/0.45),transparent)]" />
      <span className="absolute inset-x-0 bottom-0 h-90 bg-[linear-gradient(transparent,rgb(0_0_0/0.8)_75%)]" />
      <div className="absolute inset-x-4 top-15 flex items-center text-[22px] font-bold tracking-[-0.02em]">
        {i("plus", 27)}
        <span className="flex flex-1 items-center justify-center gap-5">
          Reels
          <span className="text-white/60">Friends</span>
        </span>
        {i("sliders-horizontal", 25)}
      </div>

      <div className="absolute right-3 bottom-24 flex w-12 flex-col items-center gap-5 text-[12px] font-semibold">
        {IG_ACTIONS.map(([icon, count], k) => (
          <span key={icon} className="flex flex-col items-center gap-1">
            {i(icon, 29, k ? undefined : "text-[#ff3040]", !k)}
            {count}
          </span>
        ))}
        {i("more-horizontal", 26)}
        <span className="size-8 overflow-hidden rounded-lg ring-2 ring-white">
          <Person name="ines" className="size-full rounded-none" />
        </span>
      </div>

      <div className="absolute bottom-24 left-4 w-64">
        <div className="flex items-center gap-2.5 text-[15px] font-semibold">
          <span className="rounded-full bg-[conic-gradient(#feda75,#fa7e1e,#d62976,#962fbf,#feda75)] p-0.5">
            <Person name="ines" className="size-9 ring-2 ring-black" />
          </span>
          <span className="flex items-center gap-1">
            ines.ferrand
            {i("badge-check", 15, "text-[#0095f6]", true)}
          </span>
          <span className="rounded-lg border border-white/70 px-3 py-1 text-[13px]">
            Follow
          </span>
        </div>
        <div className="mt-2.5 text-[14px] leading-snug">
          Six in the morning, nobody on the bridge.{" "}
          <span className="text-white/60">more</span>
        </div>
      </div>

      <div className="absolute inset-x-3.5 bottom-5 flex h-14 items-center rounded-full bg-[#3a3c40]/85 p-1 backdrop-blur-md [&>span]:flex [&>span]:h-full [&>span]:flex-1 [&>span]:items-center [&>span]:justify-center [&>span]:rounded-full">
        <span>{i("house", 25)}</span>
        <span className="bg-white/20">
          {i("square-play", 25, undefined, true)}
        </span>
        <span>{i("send", 25)}</span>
        <span>{i("search", 25)}</span>
        <span>{i("circle-user", 25)}</span>
      </div>
    </Handset>
  )
}

/* -------------------------------------------------------------- Google Maps */

const GM_CHIPS = [
  ["utensils", "Restaurants"],
  ["coffee", "Coffee"],
  ["shopping-bag", "Shops"],
  ["fuel", "Petrol"],
] as const

/** Other places on the map, each on the ink Google files its kind under. */
const GM_PLACES = [
  ["utensils", 60, 250, "bg-[#f28b24]"],
  ["shopping-cart", 288, 196, "bg-[#4a80f5]"],
  ["landmark", 118, 158, "bg-[#7b8b9a]"],
  ["bed", 238, 262, "bg-[#e0609a]"],
  ["tree-deciduous", 50, 326, "bg-[#34a853]"],
] as const

const GM_TABS = ["Overview", "Menu", "Reviews", "Photos", "Updates"]

function maps(i: DrawIcon) {
  const card = "bg-white dark:bg-[#1f2023]"
  const quiet = "text-[#5f6368] dark:text-[#a3a8ae]"
  const pill =
    "flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#d0f1f6] px-4 text-[#0b5563] dark:bg-[#12444d] dark:text-[#c5eef5]"
  return (
    <Handset
      status={phoneStatus(i)}
      className="bg-[#eef0f2] text-[#1f1f1f] dark:bg-[#2a2f3a] dark:text-[#e6e7ea]"
    >
      <svg
        viewBox="0 0 352 430"
        className="absolute inset-x-0 top-0 h-107.5 w-full"
        aria-hidden="true"
      >
        <path
          className="fill-[#a5dcec] dark:fill-[#17324a]"
          d="M352 0v118c-44 10-62 34-104 40-52 8-70-22-112-6C92 168 60 206 0 204v44c78 4 108-38 152-52 38-12 62 16 112 6 40-8 54-26 88-34V0Z"
        />
        <path
          className="fill-[#c3ecc6] dark:fill-[#22443a]"
          d="M0 308h86l22 40-14 82H0zM250 0h102v66l-70 22-46-34z"
        />
        <g className="stroke-[#c9d0d8] dark:stroke-[#4a5262]" strokeWidth="1">
          <g
            className="stroke-white dark:stroke-[#3d4555]"
            strokeWidth="7"
            fill="none"
          >
            <path d="M0 96 120 60 250 88M30 0l44 128M110 0l24 132M190 0l12 128M0 282l150-20 202 12M0 336h352M0 394l200-14 152 16M60 262l-8 168M134 262l-6 168M206 258l6 172M282 214l8 216M0 40l236-20" />
          </g>
        </g>
        <path
          d="M-6 238c86 8 120-40 164-50s72 18 118 6 50-22 84-32"
          className="stroke-[#f7d77b] dark:stroke-[#8a6d2c]"
          strokeWidth="9"
          fill="none"
        />
        <path
          d="M172-6c4 90-6 160 4 226s-4 140 4 216"
          className="stroke-[#f7d77b] dark:stroke-[#8a6d2c]"
          strokeWidth="9"
          fill="none"
        />
        <g
          className="fill-[#5f6b78] dark:fill-[#a9b2c0]"
          fontSize="11"
          fontWeight="500"
        >
          <text x="212" y="238">
            Christianshavn
          </text>
          <text x="196" y="352">
            Prinsessegade
          </text>
          <text x="16" y="352" className="fill-[#2f7d4a] dark:fill-[#8fd0a4]">
            Voldparken
          </text>
        </g>
      </svg>
      {GM_PLACES.map(([icon, x, y, ink]) => (
        <span
          key={icon}
          style={{ left: x, top: y }}
          className={cn(
            "absolute flex size-6 -translate-1/2 items-center justify-center rounded-full text-white ring-2 ring-white dark:ring-[#2a2f3a]",
            ink
          )}
        >
          {i(icon, 14)}
        </span>
      ))}
      <span
        style={{ left: 176, top: 290 }}
        className="absolute -translate-x-1/2 -translate-y-full text-[#ea4335] drop-shadow-[0_3px_3px_rgb(0_0_0/0.3)]"
      >
        {/* The hole in the pin, so the road does not show through it. */}
        <span className="absolute top-2.5 left-1/2 size-5 -translate-x-1/2 rounded-full bg-white" />
        {i("map-pin", 50, "relative", true)}
      </span>

      <div
        className={cn(
          "absolute inset-x-3.5 top-14 flex h-12 items-center gap-3 rounded-full px-4 text-[16px] shadow-[0_2px_8px_rgb(0_0_0/0.2)]",
          card
        )}
      >
        {i("arrow-left", 21)}
        <span className="flex-1">Krumme &amp; Kaffe</span>
        {i("mic", 20, quiet)}
        {i("x", 21, quiet)}
      </div>
      <div className="absolute top-28 left-3.5 flex gap-2 text-[13px] font-medium whitespace-nowrap">
        {GM_CHIPS.map(([icon, label]) => (
          <span
            key={label}
            className={cn(
              "flex h-8 items-center gap-1.5 rounded-full px-3 shadow-[0_1px_4px_rgb(0_0_0/0.22)]",
              card
            )}
          >
            {i(icon, 16)}
            {label}
          </span>
        ))}
      </div>
      <span
        className={cn(
          "absolute top-40 right-3.5 flex size-10 items-center justify-center rounded-full shadow-[0_1px_5px_rgb(0_0_0/0.25)]",
          card,
          quiet
        )}
      >
        {i("layers", 20)}
      </span>
      <span
        className={cn(
          "absolute top-79 right-3.5 flex size-12 items-center justify-center rounded-full text-[#1a73e8] shadow-[0_1px_6px_rgb(0_0_0/0.28)] dark:text-[#8ab4f8]",
          card
        )}
      >
        {i("locate-fixed", 23)}
      </span>

      <div
        className={cn(
          "absolute inset-x-0 top-91 bottom-0 rounded-t-3xl px-4 shadow-[0_-3px_14px_rgb(0_0_0/0.16)]",
          card
        )}
      >
        <span className="mx-auto mt-2 block h-1 w-9 rounded-full bg-black/20 dark:bg-white/25" />
        <div className="mt-2.5 flex items-center gap-2">
          <span className="flex-1 text-[21px] tracking-[-0.01em]">
            Krumme &amp; Kaffe
          </span>
          {["bookmark", "upload", "x"].map((name) => (
            <span
              key={name}
              className="flex size-9 items-center justify-center rounded-full bg-black/5 dark:bg-white/10"
            >
              {i(name, 19)}
            </span>
          ))}
        </div>
        <div
          className={cn("mt-0.5 flex items-center gap-1 text-[13px]", quiet)}
        >
          4.8
          <span className="flex text-[#fbbc04]">
            {[0, 1, 2, 3, 4].map((k) => (
              <span key={k}>{i("star", 14, undefined, true)}</span>
            ))}
          </span>
          (1,126)
          {i("info", 14)}
        </div>
        <div className={cn("mt-1 flex items-center gap-1 text-[13px]", quiet)}>
          Café · €10 to 20 ·
          {i("wheelchair", 15, "text-[#1a73e8] dark:text-[#8ab4f8]")}
        </div>
        <div className={cn("mt-1 text-[13px]", quiet)}>
          <span className="text-[#188038] dark:text-[#81c995]">Open</span> ·
          Closes 6 pm
        </div>
        <div className="mt-3 -mr-4 flex gap-2 overflow-hidden text-[14px] font-medium">
          <span className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#0b7285] px-4 text-white">
            {i("forward", 18)} Directions
          </span>
          <span className={pill}>{i("navigation-up-right", 18)}Start</span>
          <span className={pill}>{i("phone", 17)}Call</span>
          <span className={pill}>{i("globe", 17)}Website</span>
        </div>
        <div className="mt-3 -mr-4 flex h-20 gap-2 overflow-hidden">
          <span className="w-44 shrink-0 overflow-hidden rounded-xl">
            <Shot name="dining" />
          </span>
          <span className="w-32 shrink-0 overflow-hidden rounded-xl bg-[#e9dfd2]">
            <Shot name="cappuccino" className="object-contain p-1.5" />
          </span>
          <span className="flex w-24 shrink-0 items-center gap-1.5 rounded-xl bg-black/5 pl-3 text-[13px] dark:bg-white/10">
            {i("images", 18)}86
          </span>
        </div>
        <div className="mt-3 -mr-4 -ml-4 flex justify-between border-b border-black/10 px-4 text-[14px] font-medium dark:border-white/12">
          {GM_TABS.map((label, k) => (
            <span
              key={label}
              className={cn(
                "border-b-[3px] pb-2",
                k
                  ? cn("border-transparent", quiet)
                  : "border-[#0b7285] text-[#0b7285] dark:border-[#7fd3e0] dark:text-[#7fd3e0]"
              )}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="flex h-11 items-center gap-4 text-[14px]">
          {i("map-pin", 20, "text-[#0b7285] dark:text-[#7fd3e0]")}
          Prinsessegade 14, Copenhagen
        </div>
      </div>
    </Handset>
  )
}

export const PHONES = {
  whatsapp: {
    alt: "The WhatsApp chat list on an iPhone",
    draw: whatsapp,
    frame: phoneStatus,
  },
  instagram: {
    alt: "An Instagram reel of the Eiffel Tower on an iPhone",
    draw: instagram,
    frame: phoneStatus,
  },
  maps: {
    alt: "A café open in Google Maps on an iPhone",
    draw: maps,
    frame: phoneStatus,
  },
} satisfies Record<string, AppScene>
