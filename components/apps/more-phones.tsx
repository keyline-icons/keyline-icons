import {
  type AppScene,
  Handset,
  Person,
  phoneStatus,
  Shot,
} from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* ----------------------------------------------------------------- Telegram */

/** The settings list, each row's icon on the colour Telegram gives it. */
const TG_ROWS: readonly (readonly (readonly [
  icon: string,
  label: string,
  ink: string,
  value?: string,
])[])[] = [
  [["circle-user", "My Profile", "from-[#f5786b] to-[#ea4f43]"]],
  [
    ["bookmark", "Saved Messages", "from-[#5ba6fb] to-[#3a7ff6]"],
    ["phone", "Recent Calls", "from-[#86e487] to-[#5bc464]"],
    ["laptop-smartphone", "Devices", "from-[#f8c25c] to-[#f1a23a]", "2"],
    ["folder", "Chat Folders", "from-[#7ccdf9] to-[#54a8e2]"],
  ],
  [
    ["bell-dot", "Notifications and Sounds", "from-[#f5786b] to-[#ea4f43]"],
    ["lock", "Privacy and Security", "from-[#b3b5ba] to-[#8e9097]"],
    ["database", "Data and Storage", "from-[#86e487] to-[#5bc464]"],
  ],
]

const TG_TABS = [
  ["circle-user", "Contacts"],
  ["messages", "Chats"],
  ["cog", "Settings"],
] as const

function telegram(i: DrawIcon) {
  const quiet = "text-[#8e8e93]"
  const round =
    "flex h-10 items-center justify-center rounded-full bg-white shadow-[0_1px_10px_rgb(0_0_0/0.08)] ring-1 ring-black/6 dark:bg-[#2c2c2e] dark:ring-white/10"
  const card = "rounded-[23px] bg-white pl-3.5 dark:bg-[#1c1c1e]"
  const line = "border-t border-black/12 dark:border-white/12"
  return (
    <Handset
      status={phoneStatus(i)}
      className="bg-[linear-gradient(#fafafc,#efeff4_16%)] text-[15.5px] text-black dark:bg-[#000] dark:bg-none dark:text-white"
    >
      <div className="absolute inset-x-3.5 top-14 flex items-center gap-2.5 font-medium">
        <span className={cn(round, "mr-auto w-10")}>{i("qr-code", 21)}</span>
        <span className={cn(round, "w-10")}>{i("search", 22)}</span>
        <span className={cn(round, "px-3")}>Edit</span>
      </div>
      <div className="flex flex-col items-center pt-16">
        <Person name="mara" className="size-22" />
        <span className="mt-2.5 text-[24px] leading-7 font-semibold">
          Mara Lind
        </span>
        <span className={cn("leading-5", quiet)}>+44 7700 900142</span>
      </div>

      <div className="mt-6 space-y-4 px-3.5">
        <div className={cn(card, "text-[#0a7cff] dark:text-[#4aa3ff]")}>
          {(
            [
              ["camera-plus", "Change Profile Photo"],
              ["at", "Set Username"],
            ] as const
          ).map(([icon, label], k) => (
            <span key={label} className="flex h-11.5 items-center gap-3.5">
              <span className="flex w-7 justify-center">{i(icon, 25)}</span>
              <span
                className={cn("mr-3.5 flex h-full flex-1 items-center", {
                  [line]: k,
                })}
              >
                {label}
              </span>
            </span>
          ))}
        </div>
        {TG_ROWS.map((rows, group) => (
          <div key={group} className={card}>
            {rows.map(([icon, label, ink, value], k) => (
              <span key={label} className="flex h-11.5 items-center gap-3.5">
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-b text-white",
                    ink
                  )}
                >
                  {i(icon, 20, undefined, true)}
                </span>
                <span
                  className={cn(
                    "mr-3 flex h-full flex-1 items-center gap-1.5 whitespace-nowrap",
                    k && line
                  )}
                >
                  <span className="flex-1">{label}</span>
                  <span className={quiet}>{value}</span>
                  {i("chevron-right", 17, "text-[#bcbcc1] dark:text-[#5a5a5e]")}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <span className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#efeff4] to-transparent dark:from-black" />
      <span className="absolute bottom-5 left-1/2 flex h-14 -translate-x-1/2 items-center rounded-full bg-white/88 p-1 text-[10px] font-medium shadow-[0_4px_22px_rgb(0_0_0/0.14)] ring-1 ring-black/6 backdrop-blur-md dark:bg-[#2c2c2e]/88 dark:ring-white/10">
        {TG_TABS.map(([icon, label], k) => (
          <span
            key={label}
            className={cn(
              "flex h-12 w-20 flex-col items-center justify-center gap-0.5 rounded-full",
              k === 2 &&
                "bg-black/8 text-[#0a7cff] dark:bg-white/12 dark:text-[#4aa3ff]"
            )}
          >
            {i(icon, 24, undefined, k < 2)}
            {label}
          </span>
        ))}
      </span>
    </Handset>
  )
}

/* ------------------------------------------------------------------- Camera */

/** What stands in each round button: an icon, or the format spelled out. */
const CAM_TOOLS: readonly (readonly [
  icon: string | null,
  label: string,
  look?: "solid" | "on",
])[] = [
  ["zap-off", "Flash", "solid"],
  ["circle-dot-dashed", "Live", "on"],
  ["aspect-ratio", "Aspect"],
  ["timer-off", "Timer"],
  ["diff", "Exposure"],
  ["layers-3-horizontal", "Styles"],
  ["circles-three", "Filter"],
  ["moon", "Night mode", "solid"],
  [null, "Format"],
]

function camera(i: DrawIcon) {
  const live = "text-[#ffd60a]"
  const rule = "absolute bg-white/45"
  return (
    <Handset className="bg-black text-white">
      <span className="absolute top-3 left-9 flex h-6 items-center rounded-full border border-white/25 bg-white/12 px-3 text-[12px]">
        Edit
      </span>
      <span className="absolute top-5 left-49 z-30 size-1.5 rounded-full bg-[#34c759]" />
      <div className="absolute inset-x-0 top-14.5 flex items-center justify-center gap-5">
        {i("zap-off", 21, undefined, true)}
        {i("circle-dot-dashed", 21, live)}
        <span className="text-center text-[14px] leading-none">
          0.0
          <span className="mt-0.5 block text-[8.5px]">EV</span>
        </span>
      </div>

      <div className="absolute inset-x-0 top-26 h-117.5">
        <Shot from="scenes" name="lake" className="object-[38%_0]" />
        <span className={cn(rule, "inset-y-0 left-1/3 w-px")} />
        <span className={cn(rule, "inset-y-0 left-2/3 w-px")} />
        <span className={cn(rule, "inset-x-0 top-1/3 h-px")} />
        <span className={cn(rule, "inset-x-0 top-2/3 h-px")} />
      </div>

      <div className="absolute inset-x-2 top-89 bottom-2 rounded-[2.4rem] border border-white/20 bg-[#38383a]/60 backdrop-blur-xl">
        <span className="mx-auto mt-2 block h-1 w-9 rounded-full bg-white/45" />
        <div className="mt-6 grid grid-cols-3 gap-y-5 px-3">
          {CAM_TOOLS.map(([icon, label, look]) => (
            <span
              key={label}
              className="flex flex-col items-center gap-2 text-[11.5px] tracking-[0.05em] uppercase"
            >
              <span
                className={cn(
                  "flex size-15 items-center justify-center rounded-full bg-black/50",
                  look === "on" && live
                )}
              >
                {icon ? (
                  i(icon, 27, undefined, look === "solid")
                ) : (
                  <span className="text-center text-[15px] leading-none tracking-normal">
                    HEIF
                    <span className="mt-0.5 block text-[11px]">12</span>
                  </span>
                )}
              </span>
              {label}
            </span>
          ))}
        </div>
      </div>
    </Handset>
  )
}

/* ------------------------------------------------------------------ Flighty */

/**
 * Western Europe in the Mercator projection, 352 by 300, from Natural Earth's
 * 1:50m land and country lines (public domain). Lisbon is at 84, 234 on it and
 * the route is the great circle to Copenhagen.
 */
const FL_LAND =
  "M290 35l0-1 0-2 2 0 2-1 3 0 2 2-1 0-3 3-2 0-2 4-1-1 2-2-2-2zM301 262l1-2 1 1 2-1-1 1 2 1 8 1 1 0 1 1 3-1 0 2-10 1-2-2-6-1 0-1zM296 233l3-1 2 2 3 1 2 4 2 1-1 1-3-4-3 0-2-3-3-1zM366 267l-3 2-3-2-1-2 4-1 0-2 3 1zM265 48l0-4 2-2 3-2 1 1-2 1 1 4-4 5-1 1 1-2-1-2zM217 66l3 0 2-2 1 3 0-4 3-1 2 1 0 4-2 2 1 2-2 2 0 4-2 0-1-4-2-1-1-1-2-5zM210 71l0-2 5-1 1 3 0 2-2 1-3-1-1-2zM160 227l6-3-1 1 2 1 0 1-2 2-2-2-3 0zM199 217l0-1 2 0 5-4 2 3 2 4-1 2-1 10-1 0-2-1-1 3-2-1-2-2 1-9-2-4zM201 204l1-3 4-1 1-3 1 4 0 4-2 6-3-1 1-1-2-1-1-4zM227 242l2-3 1 1 3-1 3 2 12-3-3 6 0 2 1 3-1 2-2 0-5-3-10-4-1-2zM104 55l3-2-1-1 2-4-2-2 2-2-2-1 1-3 3 0-1-2 0-2 2-1 0-3 4 0 9-1-1 4-5 4 0 2 1 0-2 3 5-2 9 0 2 3-6 11-4 3 2-1 2 2-5 3-3-1 5 2 3-1 3 1 4 4 2 10 4 2 4 5-1 1 2 5-2-2-3 0 3 1 3 4 1 2-2 2 1 1 2-1 4 0 4 3-1 6-2 2-1 1-2 1 0 2-3 1 7 1 0 2-3 3-5 1-7 0-4-1 1 1-1 1-4 0 0 1-6-1-3 1-2 4-3-2-4 2-2 2-4 0 5-5 5-7 7 0 4-6-5 4-4-2-3 0 1-1-2-1-3 1-2-1 0-2 7-4 1-3-1-4-3 1 2-3 3-2 4 0 1 0 0-1 2 1-2-2 2-7-2 0-3-4 1-4 2-2-3 0-3 2-2 0-1 1-2-1-1 1-1 0-1-3 4-6-2-4 2-1-2-2 1-1-3 3 1-3-2 2-1 7-1 1 1-6-1 0 0-3 3-8-3 3-3-2zM103 85l1 1-2 1 3 11-3 7 1 1-4 1-1-1-7 4-2-1 0 2-3 2-7 1 2-2-4 1 4-3-3 1-2-1 3-3-3 0 0-1 4 0-1-2 2-2 5-1-1-1-1 1-5 1 3-3 1-3 2-1-4 0 0-1-3-1-1-2 3 0-1-2 2-1-2 0 0-3-1-1 0-1 10 0-1-1 4-3-3 0-1-1 2-2 1-3 4-1 0 3 2-4 2 1-1 2 2-1 5-1 3 5-1 2 2 0 0 2-1-1 0 3-2 3-2-1zM291 27l3-1 1-1 2 1 0 2-3 2-1-2-2-1zM328 258l1-3 3-1-1 3-3 1zM316 230l3-1 1 2 1 1-1 0-2-1 1-1-1 1-2-1zM113 85l3-3-1 2-2 1zM103 59l1-2-1-1 1-1 2 2 0 2-3 0zM102 66l0-1 2-1 0 3-1 1 0-2-1 0zM134 9l1-1-1-2 2-1 0 2 2 0-1 4-1 4 0-4-2-2zM114 93l2 0 2 1-1 1-2 0-1-2zM122 26l1-2 1 0 2 3-3 0-1-1zM98 37l0-1 2 0 0-1 3-3 0 4-2 2 1 0-4 4 0-1 1-1-1-3zM100 46l3-3 1 5 3 0-2 2 0-1-2 0-3-3zM275 10l1-1 0 1 0-2 1 0 2 1-2 3-1 0-1-2zM253 57l5-9-4 12-1-3zM242 74l1-3 2 3-1 1-2-1zM232 82l1-4 2 2 0 1 0 2-1-1-1 1-1-1zM218 77l0-2 1 0 3 2 1 1-2 1-3-2zM220 26l0-1-4-1-1-8-3 10-2 1-2-2 1 1-10 11-8 1-1-1-2 0 1-2-2 0-5-3-1-2 0-4 4 2 2-2-2 1-1-2 0-3 3-3-8 5 0-5 2-2 2 0 3-2-3 1 0-1 2-5 3-2 0 3 1-4 2-1-6 2-6 10 0-6 3-1-2-1-1-3 3-3-3 1 0-1-1-5 12-1 1 2 0-2 4-1-2-2 1-2-1 4-4 0-1-2-1 3-7 0-2-2 0-3 2 0-3-3 0-3 4 0 3 2 5-2-4 1-6-2 187 0 0 328-1 0-4-9-2 2 3 7-290 0 3-2 5-8 1-3-2-2 1-5 3-6 0-3 5-6 11-5 3-7 3-8 5-1 0 2 4 4 8 0 3-2 1 2 6 1 7-5 3-2 2 1 3-3 6-3 9-1 2-1 6-1 6 0 4 2 8-4 3 2 2-1-1-1 2 0 3 2 6-1 6-3 1 0 0 2 0-1 2 0 2 4 3-3 1 2-4 5 1 3 3 2 0 3-3 5-4 4 2 4 3 0 0 1 1-1 2 3 7 3 7 0 12 4 4 8 14 4 7 4 5-1 2-3 1-2-1-5 1-4 3-2 8-3 9 2 0 3 1 0 11 2 2 4 4-1 6 1 15 5 8-3 1-2 4 0-3 1 3-1 1-1 3 1 2 0 2 1-2-1-1 2 3 1 0-1 3 1 5 0 0-40-6 0-3-3-5-3-4 0-1 5-6 1-3-2-1-3-5-1-2 2 1-1-4 0 3-1 2-1-7 0 1-1 1 0-3-5 1 0 0-2-6-3 1-3 1 3 4-1-2-1-1-1 2-2-2-1 0-2 1-3-5 1 0-4 4-4 4 0 2 1 1-2 1 1 7 0-1-1 1-1 6-1-5-2 0-2 14 1 7-6 7-2 0-29-6-2 6-4 0-3-1-1-5 1-4-2 1-1-3-1 5 0 2-1-4 0-2-6 1 6-2 0 0-1-1 1-4 1-4 6-4 2 1 3-1 5-4 1 1-2-2 0 0 3-1 3-1 7-1 1-2 0-1 2 0 4-3 3 3 3 2 5 5 3 0 2-6-1-4 1-2 2-7 6 1-2 3-3-4 0-2-2-5-1-2 1-2-1-3 2-2 0 1 3 2 1 1 1-4-1 1 3-3-3 2 3-2 0-1-2-3-2 1-2-2 1-1 4 5 8-1 0 0-1-1-1 1 3-4 1 5 2 5 4 0 4-4-3-3 2 3 3-2 1-3-2 3 9-3-2-2 2-2-4-1 2-2-3 0-2-3-5 2-2 1 0 1-1 8 3 1-2-5-2-6 1-1-2 0 1-1 0-3-4 3 0 0-1-3 0-3-3-3-6-3-3 1 0-1-2 1-10-2-2-4-4-10-5 4 1-5-5-4-1-2 0-6-6 0-1 2 0-3-3-1-4-2-2-1-1-3 5-3-6 2-1-1-2-3 0-5 3 0-1-1 1 0 2 2 3-2 1 0 4 3 4 6 4 4 9 6 5 7 1-2 2 1 2 13 7 3 5-1 2-2-1-1-3-3 0-1-2-2 1-3 6 4 3 0 3-3 2-1 3-3 4-2 0-1-2 2-4 2-1 0-1-3-9-5-3-1-3-3 0 0-1-2-1-2-3-5 0-9-10-4-1 1-1-5-4-2-9-9-4-5 5-5 2-5 4-3 1-5-1-2-2-2 1-5-3-5 4-1 3 2 5-1 1 0 2-8 6-7 2-2 2 1 1-1 1-7 10 1 4 3 2-5 4-2 4 1 2-4 0-2 2-4 5-2-1-2 1-10 0-2 2-4 1-3 3-2-1-3-4 1-2-1 0-3-3-6 2-5-1-3 1 1-4 0-8 1 0-1-1-3 1 0-2 3-4-2 3-2 0 0-5 4-7 1-8 0-5-1-1 0-2 0-1 1-2-1 0 0-3-1 1 0-2-2-2 1-2 5-2 1-1 4-2 4 2 8-1 9 2 6-1 3 2 2-1 5 1 4-2 1-9 1-2-1 1 1-9 4 5-2-4-2-2 1-1-1-5-4-2-2-3-1-4 3 0-5-1 0-1-2-1 0-1-10-2-2-2 2-1-2-1 2 0-3-1 0-2 10-3 4 3 1-1 3 1 1-1 3 0-1-2 0-4-2-4 4 0 1 3 6 1 4-2-2-1 1-2 8-4 1-1 0-5 1-2 11-5 6 0-6-2 2 0 4 1-2-1 1-1-1-2 0-1 3-4 2-7 2 0 3-4 4-1 5-1 2 2-1-1 1-3 3 0 3 0 1 3 1-2 1 2 1-5 4 0 3 3-3-3-2-1 0-4-2 0 2-3-2-3 0-6-3-3 0-12 3 1 2-3 1 0 1 1 0-4-1 0-2 3-2 1-2-1 3-4 5-1 4-5 4-2-1 2 0 4-1 3 0 5 4 2-1 2-3 0-1 5-2 0 1 1-3 3 1 3-2 2 2 1 0 2 2 2-1 2 2 0 4 2 2-1-1 4 3 1 3-2 2-1 3-3 3 1 3 3 2-1 1 4 4 2 0-2-4 0-1-3 4 2 12-4 2-3 5-2 7-1 3 1-2 0 1 3 2 1 3 0 3-3 1-3 3-1 2-1 3-6-1 3-3 4 4 1-1-21 5-11 5-2 5 8 2 1 2 0 3-3 0-7 1-7-1 0-1 1-3-1-1-4 1-1-2 0 0-2 0-4 4-1 0-1 2-1 7-1 1-1 16 3 1-2 0-3 2 1 1-2 3 0 1-2 6 2 1-1-3-4-5 0-2-2-1-2 1-1-1-1-7 3-2-1-4 1 0-2-1 2-3 0 0 1-2 1 0-1-8 5-7 0-3 2 1-2-1-3-2 2-1 1 0-5-4-2-1-1-1 1-1-1-1-5 2-9-2-5-26 0 0 4-1-1-1 3 1 12 3 2 2-1 5 7 1 4-6 5 4 0 0 1-1 0-1 3-9 5-5 1 4 0 1 1-2 1 1 3-2 5 1 4-1 3 0 2-3 10-1 2-7-1-1 2-1-1-2 3 1 4-1 1-6 1-3-1 1-4-4-6 2 0 0-2 1 0 0-2-3-4-5-10 0-3-1-2-1-3-1 0 0-8 0-1 1 1z"
const FL_BORDERS =
  "M278 201l2 3 1 3M281 207l-1 5 2 3 2 1M284 216l0 2-2 4-3 2 1 1-1 1-2 0M273 207l-1-3 3-4 1 2 2-1M156 201l-2 1 0-1M154 201l2-1 0 1M257 144l-1 2 2 3M258 149l0 3-5 1 2 1-1 1 0 4-3 2M251 161l-1 1-7 1-2 2-6-1M235 164l-8-2-2-3-6 1-2 2-3-1M214 161l-1-1-1 1-4-2M208 159l0-2M208 157l0-3M208 154l3 0 1 3 2-3 3 0 1 2 7-3 1-1 3 1 2 2 0-2-2-5 4-2 1-2 2 0 0-2M236 142l2 2 4 0 3-4 6 2 3 0 3 2M184 122l3 3-2 3M185 128l-1 0-1 2 0 4M183 134l-2 0-4-2 0-4-2 2-3 0 0-3-3-1-1-2-2 0-1-3-2 1-2-4M167 115l0 1 3 1 3-2M173 115l5-1 1 2 2 0 2 2-1 3M330 206l-3 1-2-2-4 1-2 2M319 208l-1 0 0 3-1 1-5 1-5-3-10 2M297 212l0-4-4-5M293 203l1-1 0-4 1 0 2-3-3-2-1-3 2-4M295 186l2 1 0 2 17 2 4-3 6-2 10 4M271 180l2 0-2 4 3 3-2 1 2 3-2 1M272 192l-2 0 1 2-1 0-3 3 0 4M267 201l-5-3M261 197l-2-4-6-6-2-4-2-2 0-4 1-1 3 2 1-2 3 0 6 2 5 0 3 2M331 61l1 1 2 0 2 2 1-1 2 1 1 3 3-2 2 0 5 3-1 3 1 3-1 3 2 2 0 2 2 3 3 2-1 2 5 2 2 3-4 3-5-1-1 2 2 3 0 5 1 2M355 107l-4 0-2 2-2 4 0 3-2-2-6 1-1-3-3 2-3-2-3 1-1 1 0-1-2 0-1-2-9-2-10 1-2 3-2-1-1 1M301 113l0-5-3-3 5-5-3-13M300 87l6 0 3-1 1-1 3-2 1 1 1 0-1-2 2-6 3-3 2 0 1-1-2-1 1-4M321 67l3-2 3 0 4-4M208 157l0 2M214 161l0 3-3-1 1 4-2-1-2 0-1-2-1 0-2 6-3-3-1-2-4 5-5 0M191 170l-1-3-1-2-2 0-1 2-2 0 3-7 4-4 0-1 2 0 2-1M195 154l6 0 0-2 7 2M366 264l-4 0M243 120l1 0 0-1 7 4 2 0-1 2 3 3 2-1 0-2 3 2 2-1-1 2 2 2 1-1 4 2 1 3M269 134l-4 3 0 2-3 2-4 0-1 3M236 142l-7-7-2-3 1-2-3-4 1 1 2-2 2 0 4-3 6-2 0-1 1 0 1 2 1-1M239 87l0 1M239 89l1 6-2 4 4 4-1 1 1 3-1 3 3 6-1 4M195 154l0-6 4-8-5-2-5 0-2-3M187 135l1-4-2-1-1-2M184 122l1-2-2-1 2-2 1-3-2-4 6-1-1-2 2-3-2-1 0-1 2-1 1-7M202 76l7 1M201 249l-2 4 1 1-1 5 1 5-1 3-5 6 0 2 2 4 2 2 2 4 5 4 3 14M208 303l-2 1 3 5 1 7M88 314l9-6 4 0 1-2 6-1 4-4 8-4-1-2 1-3 5-2 1-1 10-1 0-1 2-2-3-2-2-4 0-12-3-3M310 314l-2-11 2-4-1-5 2-2M133 193l2 2 0 1 1 0 5 3 7 1 2-2 4 3M156 201l2 2 8-1M95 247l0-4 3-4-2-2 2-5-3-6 3-1 1-2-1-1 1-1 0-6 4-5-2-1 0-3-4 0-2 1-4 1-1-3-4 1M330 20l1 1-1 1-3 7 0 7 2 4-2 1-1 4M326 45l-3-1-3 0-3-3-5-3-6 2M347 -15l-8 11-10 10M183 134l4 1M191 170l-1 1 2 4 0 1-3 2 2 2-1 5 3 1 2 0-1 4M103 85l-3 1-2-4-2 3-4-1-1-2 2-3-1-1 3-1 2-3M284 216l4 0 2-2 4 0 3-2M319 208l2 1 0 2-2 2 0 2-2 2M267 201l0 1M270 170l1 5 2 2-1 0-1 3M235 174l2 0 3 0 1-2 2 2 3 0 0-2 2-2 0-3 4-2 1-1 1 0M254 164l9 7 3 0 4-1M291 146l5 4M296 150l-6 4-5 12-6 2M279 168l-4-1-5 3M254 164l-1-3-2 0M258 149l4 3 7 0 0-2 6-3 2 1 2-1 1-3 7 0 2 2 2 0M235 164l-2 3 2 0-1 2 3 4-1 0M227 188l1 0-1 0M288 204l-2 1-2-1-2 1 0 2-1 0M278 201l0-2 2-1M280 198l3-3 3 4 3 1-1 4M208 303l2-1 2-3 0-6 1-1 8-6 0-6M284 72l-1-1M300 87l0-3-4-2M296 82l0-6-2-2-3 0-6-2M284 62l7-4 14 2 4-2 2 3 4 1 6 5M326 45l3 2-1 6 1 0 2 4 0 4M332 174l-1-1 1-10-1-3-7-12-3-1M321 147l2-1 4-1 6 4 2-1 1 2 2 0 0 5 3 2 0 3 2 1 0 3 1 1-2 1-3-1-1 0 0-1-1 1 0 4-3 3 0 2-2 0M288 204l5-1M272 192l2 3 6 3M226 -14l-1 3 4 4 1 2-1 4-3 0 2 8-1 5-3 3-2 3 1 4-1 5-1 0-1-1M275 81l21 1M301 113l3 7 0 1 0 3-2 1-7 8 0 5 1 1-2 0M294 139l-6-4-4 0-1 1-3 0-2 2-2-1 0-1-2-3-2 2-3-1M332 174l3 2 5-1 2 1M295 186l-1-2 1-2-1-1-3 2-5-3 1-1-1-1 1-1-4-3-1-3-3-3M296 150l2-1 2 1 8 0 2 2 3-2 5 0 1-2 2-1M366 105l-6 0-2 3-3-1M294 139l-3 7"
const FL_ROUTE =
  "M84 234 97.5 214.1 112.1 193.9 127.7 173.4 144.6 152.5 162.9 131.4 182.9 110.1 204.7 88.8 228.5 67.6"

const FL_CITIES = [
  ["Dublin", 103, 93],
  ["London", 144, 114],
  ["Berlin", 233, 103],
  ["Munich", 221, 148],
  ["Rome", 227, 207],
] as const

const FL_LAYERS: readonly (readonly [icon: string, solid?: boolean])[] = [
  ["earth", true],
  ["route"],
  ["cloud", true],
  ["navigation"],
]

/** Leaving and arriving: the times are local, an hour apart. */
const FL_ENDS = [
  {
    mark: "circle-arrow-up-right",
    arrow: "arrow-up-right",
    port: "LIS • Lisbon Humberto Delgado",
    time: "10:25",
    was: "",
    state: "On Time",
    left: "Departs in 44m",
    gate: "22",
    terminal: "Terminal 1",
  },
  {
    mark: "circle-arrow-down-right",
    arrow: "arrow-down-right",
    port: "CPH • Copenhagen Kastrup",
    time: "14:48",
    was: "15:00",
    state: "12m Early",
    left: "Arrives in 4h 7m",
    gate: "B8",
    terminal: "Terminal 3",
  },
] as const

function flighty(i: DrawIcon) {
  const good = "text-[#1c9a4b] dark:text-[#41d97f]"
  const quiet = "text-[#6f757c] dark:text-[#9a9ea6]"
  const line = "border-black/8 dark:border-white/10"
  const tag =
    "absolute flex h-4.5 items-center gap-1 rounded-[3px] bg-[#3f7de0] px-1.5 text-[10.5px] font-medium text-white"
  const end = (one: (typeof FL_ENDS)[number]) => (
    <div className="flex items-end px-3.5 py-2.5">
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-[12.5px] font-semibold">
          {i(one.mark, 14, undefined, true)}
          {one.port}
          {i("chevron-right", 13)}
        </span>
        <span className="mt-0.5 flex items-baseline gap-1.5">
          <span
            className={cn(
              "text-[29px] leading-9 font-semibold tracking-[-0.02em]",
              good
            )}
          >
            {one.time}
          </span>
          {one.was && (
            <s className={cn("text-[13px] font-medium", quiet)}>{one.was}</s>
          )}
        </span>
        <span className="block text-[12.5px]">
          <span className={cn("font-semibold", good)}>{one.state}</span>
          <span className={quiet}> • {one.left}</span>
        </span>
      </span>
      <span className="flex flex-col items-end gap-1.5">
        <span className="flex h-7 items-center gap-0.5 rounded-md bg-[#ffcb3d] pr-2 pl-1.5 text-[16px] font-bold text-black">
          {i(one.arrow, 17)}
          {one.gate}
        </span>
        <span className={cn("text-[12.5px]", quiet)}>{one.terminal}</span>
      </span>
    </div>
  )
  return (
    <Handset
      status={phoneStatus(i)}
      className="bg-[#74bdf3] text-black dark:bg-[#17334f] dark:text-white"
    >
      <svg
        viewBox="0 0 352 300"
        className="absolute inset-x-0 top-0 h-75 w-full"
        aria-hidden="true"
        fill="none"
      >
        <path className="fill-[#d6ebb2] dark:fill-[#2b4638]" d={FL_LAND} />
        <path
          className="stroke-[#b2c98d] dark:stroke-[#47664f]"
          d={FL_BORDERS}
        />
        <path stroke="#2c58b8" strokeWidth="4" d={FL_ROUTE} />
        <path
          stroke="#8fb6f5"
          strokeWidth="4"
          strokeDasharray="7 7"
          d={FL_ROUTE}
        />
        <circle
          cx="229"
          cy="68"
          r="4"
          fill="#fff"
          stroke="#2c58b8"
          strokeWidth="2"
        />
        <g
          className="fill-[#2f3a2c] dark:fill-[#c9d6cb]"
          fontSize="9.5"
          fontWeight="500"
        >
          {FL_CITIES.map(([city, x, y]) => (
            <g key={city}>
              <circle cx={x} cy={y} r="1.6" />
              <text
                x={city === "London" ? x - 4 : x + 4}
                y={y + 3.5}
                textAnchor={city === "London" ? "end" : undefined}
              >
                {city}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <span className={cn(tag, "top-[59px] right-[132px]")}>
        Copenhagen
        <span className="opacity-75">CPH</span>
      </span>
      <span className={cn(tag, "top-[227px] left-[100px]")}>
        Lisbon
        <span className="opacity-75">LIS</span>
      </span>
      {i(
        "plane",
        28,
        "absolute top-[220px] left-[70px] -rotate-11 text-white drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.55)]",
        true
      )}
      <span className="absolute top-15 right-3.5 flex flex-col items-center gap-4 rounded-full bg-white/80 px-2 py-3 shadow-[0_1px_6px_rgb(0_0_0/0.14)] dark:bg-[#1c1c1e]/80">
        {FL_LAYERS.map(([icon, solid]) => (
          <span key={icon}>{i(icon, 19, undefined, solid)}</span>
        ))}
      </span>

      <div className="absolute inset-x-1.75 top-67 bottom-1.75 overflow-hidden rounded-t-[1.6rem] rounded-b-[2.2rem] bg-white shadow-[0_-2px_14px_rgb(0_0_0/0.16)] dark:bg-[#1c1c1e]">
        <div className="flex h-15 items-center gap-2.5 px-3.5">
          <svg viewBox="0 0 30 30" className="size-7.5" aria-hidden="true">
            <path fill="#1d4f91" d="M13 3h9l5 24H3Z" />
            <path fill="#ffb03a" d="M9.4 11.6 24.6 15l1 4.8L5.4 20Z" />
          </svg>
          <span className="flex-1 leading-tight">
            <span className={cn("block text-[11.5px]", quiet)}>
              NORDLYS 214 • FRI, 18 JUN
            </span>
            <span className="text-[17px] font-semibold tracking-[-0.01em]">
              Lisbon to Copenhagen
            </span>
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-black/6 dark:bg-white/12">
            {i("x", 18)}
          </span>
        </div>
        <div
          className={cn(
            "border-y bg-[#f1faf4] px-3.5 py-2 leading-tight dark:bg-[#19291f]",
            line
          )}
        >
          <span className="block text-[15px] font-semibold">
            Gate Departure in <span className={good}>44m</span>
          </span>
          <span className="mt-1 flex items-center gap-0.5 text-[12.5px]">
            Inbound aircraft has arrived
            {i("chevron-right", 13)}
          </span>
        </div>
        {end(FL_ENDS[0])}
        <div
          className={cn(
            "flex items-center gap-1 px-3.5 text-[11.5px] after:ml-1.5 after:flex-1 after:border-t after:border-black/8 dark:after:border-white/10",
            quiet
          )}
        >
          {i("clock", 12)}
          3h 23m • 2,472 km
        </div>
        {end(FL_ENDS[1])}
        <div className="mt-1 grid grid-cols-2 gap-2.5 px-3.5 text-[13px] leading-tight font-semibold">
          {(
            [
              ["id-card", "Booking Code"],
              ["armchair", "Seat"],
            ] as const
          ).map(([icon, label], k) => (
            <span key={label} className={cn("rounded-xl border p-2.5", line)}>
              <span className="mb-1.5 flex items-center justify-between">
                {i(icon, 21)}
                {!k && (
                  <span className="text-[10.5px] text-[#2f7cf6]">PASTE</span>
                )}
              </span>
              {label}
              <span className={cn("block text-[11.5px] font-normal", quiet)}>
                Tap to Edit
              </span>
            </span>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-b from-white/0 to-white to-55% px-4 pt-10 pb-5 dark:from-[#1c1c1e]/0 dark:to-[#1c1c1e]">
          <span className="flex h-11 items-center gap-5 rounded-full bg-[#ececef] px-4.5 shadow-[0_1px_5px_rgb(0_0_0/0.14)] dark:bg-[#38383b]">
            {i("plane", 21, undefined, true)}
            {i("more-horizontal", 22)}
          </span>
          <span className="flex h-11 items-center gap-2 rounded-full bg-[#2f7cf6] px-5 text-[15px] font-semibold text-white shadow-[0_1px_5px_rgb(0_0_0/0.18)]">
            {i("upload", 20)}
            Share
          </span>
        </div>
      </div>
    </Handset>
  )
}

export const MORE_PHONES = {
  telegram: {
    alt: "Telegram's settings on an iPhone",
    draw: telegram,
    frame: phoneStatus,
  },
  camera: {
    alt: "The iPhone's Camera with its controls open over a lake",
    draw: camera,
  },
  flighty: {
    alt: "A flight from Lisbon to Copenhagen in Flighty, on an iPhone",
    draw: flighty,
    frame: phoneStatus,
  },
} satisfies Record<string, AppScene>
