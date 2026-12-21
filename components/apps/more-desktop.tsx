import { FigmaLogo, GmailLogo, OpenAILogo } from "@/components/brand-logos"
import {
  type AppScene,
  AppWindow,
  BrowserWindow,
  browserBar,
  Lights,
  Person,
} from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ ChatGPT */

const GPT_SIDE = [
  ["square-pen", "New chat"],
  ["search", "Search chats"],
  ["images", "Images"],
  ["grid-circles", "Apps"],
  ["square-terminal", "Codex"],
  ["folder-plus", "Projects"],
] as const

const GPT_CHATS = [
  "Two hours in Copenhagen",
  "Bread that will not rise",
  "Name ideas for a ferry blog",
  "Explain tides to a six year old",
  "Fix my running plan",
  "Armchair fabric, how much",
  "Letter to the landlord",
  "Weeknight soups",
  "What is a bothy",
]

const GPT_STOPS = [
  [
    "Rosenborg Garden, 25 minutes.",
    "Five minutes on foot from the station. Walk the lime avenue to the castle and out by the east gate.",
  ],
  [
    "Torvehallerne, 30 minutes.",
    "Two glass market halls. Get a coffee and an open sandwich, and eat outside.",
  ],
  [
    "The Lakes, 35 minutes.",
    "Follow the water south. It brings you most of the way back to your platform.",
  ],
] as const

function chatgpt(i: DrawIcon) {
  const quiet = "text-[#5d5d5d] dark:text-[#afafaf]"
  return (
    <BrowserWindow bar={browserBar(i, "chatgpt.com")}>
      <div className="flex h-full bg-white text-sm text-[#0d0d0d] dark:bg-[#212121] dark:text-[#ececec]">
        <div className="flex w-60 shrink-0 flex-col border-r border-black/5 bg-[#f9f9f9] p-2 min-[90rem]:w-66 dark:border-white/5 dark:bg-[#171717]">
          <div className="flex h-11 items-center justify-between px-2.5">
            <OpenAILogo className="size-6" />
            {i("panel-left", 20, quiet)}
          </div>
          <div className="mt-1.5">
            {GPT_SIDE.map(([icon, label]) => (
              <span
                key={label}
                className="flex h-9 items-center gap-2.5 px-2.5"
              >
                {i(icon, 19)}
                {label}
              </span>
            ))}
          </div>
          <span
            className={cn("mt-4 flex h-8 items-center gap-1 px-2.5", quiet)}
          >
            Your chats{" "}
          </span>
          <div className="min-h-0 flex-1 overflow-hidden">
            {GPT_CHATS.map((chat, k) => (
              <span
                key={chat}
                className={cn(
                  "flex h-9 items-center justify-between rounded-lg px-2.5",
                  !k && "bg-black/6 dark:bg-white/10"
                )}
              >
                <span className="truncate">{chat}</span>
                {!k && i("more-horizontal", 17, quiet)}
              </span>
            ))}
          </div>
          <span className="flex h-12 shrink-0 items-center gap-2.5 px-2">
            <Person name="mara" className="size-7" />
            <span className="leading-tight">
              <span className="block">Mara Lind</span>
              <span className={cn("block text-xs", quiet)}>Plus</span>
            </span>
          </span>
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="flex h-14 items-center px-4">
            <span className="mr-auto flex items-center gap-1 text-lg">
              ChatGPT
              {i("chevron-down", 17, quiet)}
            </span>
            <span className="mr-4 flex items-center gap-1.5">
              {i("upload", 18)} Share
            </span>
            {i("more-horizontal", 20)}
          </div>
          <div className="mx-auto w-160 max-w-full px-4 text-[15px] leading-6.5 min-[90rem]:w-184 min-[90rem]:text-base min-[90rem]:leading-7">
            <span className="ml-auto block w-fit max-w-110 rounded-3xl bg-[#f4f4f4] px-4.5 py-2.5 dark:bg-[#303030]">
              I have two hours in Copenhagen before my train from Nørreport.
              What can I see on foot, with a bag?
            </span>
            <p className="mt-7">
              Stay north of the station, where everything is flat and close
              together:
            </p>
            <ol className="mt-3 space-y-2.5">
              {GPT_STOPS.map(([name, text], k) => (
                <li key={name} className="flex gap-3">
                  <span className={quiet}>{k + 1}.</span>
                  <span>
                    <strong className="font-semibold">{name}</strong> {text}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 max-[90rem]:hidden">
              That leaves you half an hour in hand. Lockers are downstairs at
              the station if the bag gets heavy.
            </p>
            <span className={cn("mt-4 flex items-center gap-4", quiet)}>
              {[
                "copy",
                "thumbs-up",
                "thumbs-down",
                "upload",
                "rotate-cw",
                "more-horizontal",
              ].map((name) => (
                <span key={name}>{i(name, 18)}</span>
              ))}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 pb-2.5 text-center">
            <span className="mx-auto flex h-14 w-152 max-w-[94%] items-center gap-3 rounded-full border border-black/10 bg-white pr-2.5 pl-4 text-base shadow-[0_4px_12px_rgb(0_0_0/0.06)] min-[90rem]:w-176 dark:border-transparent dark:bg-[#303030]">
              {i("plus", 21)}
              <span className={cn("flex-1 text-left", quiet)}>
                Ask anything
              </span>
              {i("mic", 20)}
              <span className="flex size-9 items-center justify-center rounded-full bg-[#0d0d0d] text-white dark:bg-white dark:text-[#0d0d0d]">
                {i("audio-lines", 19)}
              </span>
            </span>
            <span className={cn("mt-2 block text-xs", quiet)}>
              ChatGPT can make mistakes. Check important info.
            </span>
          </div>
        </div>
      </div>
    </BrowserWindow>
  )
}

/* -------------------------------------------------------------------- Figma */

const FG_RAIL = [
  ["file", "File"],
  ["sparkle", "Agents"],
  ["circle-plus", "Assets"],
  ["toolbox", "Tools"],
  ["hexagon", "Variables"],
] as const

const FG_LAYERS: readonly (readonly [
  icon: string,
  name: string,
  depth: number,
  state?: "open" | "shut" | "picked",
])[] = [
  ["frame", "Ticket", 0, "open"],
  ["type", "Oban to Craignure", 1],
  ["group", "Times", 1, "shut"],
  ["frame", "Boarding pass", 1, "picked"],
  ["image", "Code", 2],
  ["type", "Deck B", 2],
  ["type", "Lane 4", 2],
  ["diamond", "Button", 1, "shut"],
  ["frame", "Sailings", 0, "shut"],
  ["frame", "Payment", 0, "shut"],
  ["frame", "Cover", 0, "shut"],
]

const FG_TOOLS = [
  "cursor",
  "frame",
  "square",
  "vector-point-pen",
  "type",
  "braces",
  "message",
  "grid-circles-plus",
] as const

/** The four ways into the file at the toolbar's end, the second one open. */
const FG_MODES = ["scribble", "pencil-ruler", "diamond-dot", "code-xml"]

const FG_FIELD = "flex h-7 min-w-0 rounded-md bg-[#f5f5f5] dark:bg-[#383838]"

/** A field in the inspector: a letter or an icon, then its value. */
const fgField = (lead: React.ReactNode, value: string) => (
  <span className={cn(FG_FIELD, "flex-1 items-center gap-2 px-2")}>
    <span className="text-[#8c8c8c] dark:text-[#a6a6a6]">{lead}</span>
    {value}
  </span>
)

function figma(i: DrawIcon) {
  const rule = "border-[#e6e6e6] dark:border-[#444]"
  const quiet = "text-[#7a7a7a] dark:text-[#b3b3b3]"
  const head = "flex h-8 items-center gap-2.5 font-semibold"
  const small = cn("block pt-1 pb-0.5 text-[10px] leading-3.5", quiet)
  const buttons = (names: readonly string[]) => (
    <span className={cn(FG_FIELD, "flex-1 items-center justify-around")}>
      {names.map((name) => (
        <span key={name}>{i(name, 15)}</span>
      ))}
    </span>
  )
  return (
    <AppWindow className="flex flex-col bg-white text-[11.5px] text-[#1e1e1e] ring-black/10 dark:bg-[#2c2c2c] dark:text-white dark:ring-white/15">
      <div className="flex h-10 shrink-0 items-stretch bg-[#f0eeec] dark:bg-[#1e1e1e]">
        <span className="flex items-center px-4">
          <Lights />
        </span>
        <span className={cn("flex items-center border-l px-3", rule, quiet)}>
          {i("house", 16)}
        </span>
        {["Icon tests", "Ferry tickets"].map((tab, k) => (
          <span
            key={tab}
            className={cn(
              "flex items-center gap-2 border-l px-3.5",
              rule,
              k ? "bg-white font-medium dark:bg-[#2c2c2c]" : cn("pr-8", quiet)
            )}
          >
            {i("vector-point-pen", 15, k ? "text-[#0d99ff]" : undefined)}
            {tab}
            {k > 0 && i("x", 14, cn("ml-1", quiet))}
          </span>
        ))}
        <span className={cn("flex items-center border-l px-3", rule, quiet)}>
          {i("plus", 15)}
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        <div
          className={cn(
            "flex w-57 shrink-0 flex-col border-r min-[90rem]:w-68",
            rule
          )}
        >
          <div className={cn("flex h-14 items-center border-b", rule)}>
            <span className="flex w-13 justify-center">
              <FigmaLogo className="h-4.5 w-3 brightness-0 dark:invert" />
            </span>
            <span className={cn("flex-1 border-l pl-3 leading-tight", rule)}>
              <span className="flex items-center gap-1 text-[12.5px] font-semibold">
                Ferry tickets
                {i("chevron-down", 12)}
              </span>
              <span className={quiet}>Slow Crossings</span>
            </span>
            {i("panel-left", 16, "mr-3")}
          </div>
          <div className="flex min-h-0 flex-1">
            <div className="flex w-13 shrink-0 flex-col items-center gap-2.5 pt-2.5 text-[9.5px]">
              {FG_RAIL.map(([icon, label], k) => (
                <span
                  key={label}
                  className={cn(
                    "flex flex-col items-center gap-0.5",
                    k === 4 && cn("mt-1 border-t pt-3", rule)
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7.5 items-center justify-center rounded-md",
                      !k &&
                        "bg-[#e5f4ff] text-[#0d99ff] dark:bg-[#394360] dark:text-[#7cc4f8]"
                    )}
                  >
                    {i(icon, 17)}
                  </span>
                  {label}
                </span>
              ))}
            </div>
            <div className={cn("min-w-0 flex-1 border-l", rule)}>
              <div className={cn("border-b px-2 pt-1 pb-2.5", rule)}>
                <span className={cn(head, "px-1.5")}>
                  <span className="flex-1">Pages</span>
                  {i("search", 14)}
                  {i("plus", 14)}
                </span>
                <span className="flex h-7 items-center rounded-md bg-[#f5f5f5] px-2 font-medium dark:bg-[#444]">
                  Mobile
                </span>
                <span className="flex h-7 items-center px-2">Desktop</span>
              </div>
              <div className="px-2 pt-1">
                <span className={cn(head, "px-1.5")}>Layers</span>
                {FG_LAYERS.map(([icon, name, depth, state]) => (
                  <span
                    key={name}
                    style={{ paddingLeft: 4 + depth * 14 }}
                    className={cn(
                      "flex h-7 items-center gap-1.5 rounded-md pr-2",
                      state === "picked" && "bg-[#e5f4ff] dark:bg-[#394360]"
                    )}
                  >
                    <span className="flex w-2.5 shrink-0">
                      {state &&
                        i(
                          state === "shut" ? "chevron-right" : "chevron-down",
                          10,
                          quiet
                        )}
                    </span>
                    {i(icon, 13, state === "picked" ? undefined : quiet)}
                    <span className="flex-1 truncate">{name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-w-0 flex-1 overflow-hidden bg-[#f5f5f5] dark:bg-[#1e1e1e]">
          <div className="absolute top-8 left-1/2 flex -translate-x-1/2 gap-6 min-[90rem]:top-11 min-[90rem]:gap-14">
            <div className="w-54 min-[90rem]:w-72">
              <span className={cn("mb-1.5 block", quiet)}>Ticket</span>
              <div className="flex h-118 flex-col rounded-[28px] bg-[#0e3b43] p-4 text-[13px] text-white min-[90rem]:h-142 min-[90rem]:p-5">
                <span className="flex items-center justify-between">
                  {i("chevron-left", 19)}
                  <span className="font-medium">Your crossing</span>
                  {i("upload", 18)}
                </span>
                <span className="mt-6 text-[22px] leading-tight font-semibold tracking-tight min-[90rem]:mt-8 min-[90rem]:text-[28px]">
                  Oban to
                  <br />
                  Craignure
                </span>
                <span className="mt-3 flex items-center gap-3 text-white/75">
                  <span className="flex items-center gap-1.5">
                    {i("clock", 15)}
                    14:05
                  </span>
                  <span className="flex items-center gap-1.5">
                    {i("users", 15)}2
                  </span>
                  <span className="flex items-center gap-1.5">
                    {i("car", 16)}1
                  </span>
                </span>
                <span className="relative my-auto block bg-[#f6e7c8] p-4 text-[#0e3b43] ring-[1.5px] ring-[#0d99ff]">
                  {[
                    "-top-1 -left-1",
                    "-top-1 -right-1",
                    "-bottom-1 -left-1",
                    "-right-1 -bottom-1",
                  ].map((spot) => (
                    <span
                      key={spot}
                      className={cn(
                        "absolute size-2 bg-white ring-1 ring-[#0d99ff]",
                        spot
                      )}
                    />
                  ))}
                  <span className="flex items-center justify-between">
                    {i("ship", 26)}
                    {i("qr-code", 40)}
                  </span>
                  <span className="mt-3 flex justify-between font-medium">
                    <span>Deck B</span>
                    <span>Lane 4</span>
                  </span>
                  <span className="absolute -bottom-6.5 left-1/2 -translate-x-1/2 rounded-sm bg-[#0d99ff] px-1.5 py-0.5 text-[10.5px] whitespace-nowrap text-white">
                    248 × 112
                  </span>
                </span>
                <span className="space-y-2.5 text-white/80 max-[90rem]:hidden">
                  <span className="flex items-center gap-2.5">
                    {i("car", 18)}
                    Be in lane 4 by 13:35
                  </span>
                  <span className="flex items-center gap-2.5">
                    {i("coffee", 18)}
                    The café is open on deck B
                  </span>
                </span>
                <span className="mt-6 flex h-11 items-center justify-center gap-2 rounded-full bg-[#ff8f5a] font-semibold text-[#0e3b43]">
                  {i("wallet", 18)}
                  Add to wallet
                </span>
              </div>
            </div>
            <div className="w-54 min-[90rem]:w-72">
              <span className={cn("mb-1.5 block", quiet)}>Sailings</span>
              <div className="h-118 rounded-[28px] bg-[#fffaf0] p-4 text-[13px] text-[#0e3b43] min-[90rem]:h-142 min-[90rem]:p-5">
                <span className="flex items-center justify-between">
                  {i("menu", 19)}
                  <span className="font-medium">Friday</span>
                  {i("calendar-days", 18)}
                </span>
                <div className="mt-5 space-y-2.5">
                  {(
                    [
                      ["09:50", "Calm", "waves"],
                      ["11:55", "Light rain", "cloud-rain"],
                      ["14:05", "Bright", "sun"],
                      ["16:00", "Windy", "wind"],
                      ["18:10", "Clear", "moon"],
                    ] as const
                  ).map(([time, sky, icon], k) => (
                    <span
                      key={time}
                      className={cn(
                        "flex h-15 items-center gap-3 rounded-2xl px-3.5 min-[90rem]:h-19",
                        k === 2 ? "bg-[#0e3b43] text-white" : "bg-[#0e3b43]/6"
                      )}
                    >
                      {i(icon, 21)}
                      <span className="flex-1 leading-snug">
                        <span className="block text-[15px] font-semibold">
                          {time}
                        </span>
                        <span className="opacity-65">{sky}</span>
                      </span>
                      {i(k === 2 ? "check" : "chevron-right", 17)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <span className="absolute top-[42%] left-1/2 text-[#0fa958]">
            {i("cursor", 20, undefined, true)}
            <span className="ml-3.5 block rounded-md bg-[#0fa958] px-2 py-1 font-medium text-white">
              Otto
            </span>
          </span>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center rounded-xl bg-white p-1.5 shadow-[0_2px_10px_rgb(0_0_0/0.16)] dark:bg-[#2c2c2c]">
            {FG_TOOLS.map((name, k) => (
              <span key={name} className="flex items-center">
                <span
                  className={cn(
                    "flex size-7.5 items-center justify-center rounded-md",
                    !k && "bg-[#0d99ff] text-white"
                  )}
                >
                  {i(name, 18)}
                </span>
                {k < 7 && i("chevron-down", 9, "mr-1 ml-0.5")}
              </span>
            ))}
            <span className={cn("ml-1.5 border-l pl-2", rule)}>
              <span className="flex rounded-md bg-[#f0f0f0] dark:bg-[#444]">
                {FG_MODES.map((name, k) => (
                  <span
                    key={name}
                    className={cn(
                      "flex size-7.5 items-center justify-center rounded-md",
                      k === 1
                        ? "bg-white text-[#0d99ff] shadow-[0_1px_3px_rgb(0_0_0/0.2)] dark:bg-[#2c2c2c]"
                        : quiet,
                      k !== 1 && "max-[90rem]:hidden"
                    )}
                  >
                    {i(name, 16)}
                  </span>
                ))}
              </span>
            </span>
          </div>
        </div>

        <div className={cn("w-52 shrink-0 border-l min-[90rem]:w-60", rule)}>
          <div className={cn("border-b px-3 pb-2", rule)}>
            <div className="flex h-12 items-center gap-1.5">
              <span className="mr-auto flex items-center -space-x-1.5">
                <Person
                  name="mara"
                  className="size-6 ring-2 ring-white dark:ring-[#2c2c2c]"
                />
                <Person name="otto" className="size-6 ring-2 ring-[#0fa958]" />
                {i("chevron-down", 10, "ml-3")}
              </span>
              {i("play", 16)}
              {i("chevron-down", 10, "mr-1")}
              <span className="rounded-md bg-[#0d99ff] px-2.5 py-1.5 font-medium text-white">
                Share
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[#f5f5f5] px-2 py-1 font-semibold dark:bg-[#444]">
                Design
              </span>
              <span className={quiet}>Prototype</span>
              <span className="ml-auto flex items-center gap-0.5">
                86%
                {i("chevron-down", 10)}
              </span>
            </div>
          </div>
          <div
            className={cn("flex h-10 items-center gap-3 border-b px-3", rule)}
          >
            <span className="mr-auto flex items-center gap-1 text-[13px] font-semibold">
              Frame
              {i("chevron-down", 11)}
            </span>
            {i("code-xml", 15)}
            {i("diamonds", 15)}
            {i("more-horizontal", 15)}
          </div>
          <div className={cn("border-b px-3 pb-2.5", rule)}>
            <span className={head}>Position</span>
            <span className={cn(small, "pt-0")}>Alignment</span>
            <span className="flex items-center gap-1.5">
              {buttons([
                "align-start-vertical",
                "align-center-vertical",
                "align-end-vertical",
              ])}
              {buttons([
                "align-start-horizontal",
                "align-center-horizontal",
                "align-end-horizontal",
              ])}
              {i("align-vertical-space-around", 15)}
            </span>
            <span className={small}>Position</span>
            <span className="flex gap-1.5 pr-5.5">
              {fgField("X", "20")}
              {fgField("Y", "216")}
            </span>
            <span className={small}>Rotation</span>
            <span className="flex gap-1.5 pr-5.5">
              {fgField(i("angle", 13), "0°")}
              {buttons([
                "rotate-cw-square",
                "flip-horizontal",
                "flip-vertical",
              ])}
            </span>
          </div>
          <div className={cn("border-b px-3 pb-2.5", rule)}>
            <span className={head}>
              <span className="flex-1">Layout</span>
              {i("minimize-2", 14)}
              {i("grid-2x2-plus", 14)}
            </span>
            <span className={cn(small, "pt-0")}>Flow</span>
            <span className={cn(FG_FIELD, "mr-5.5 items-center")}>
              {["workflow", "rows-2", "columns-2", "grid-squares"].map(
                (name, k) => (
                  <span
                    key={name}
                    className={cn(
                      "flex h-7 flex-1 items-center justify-center rounded-md",
                      k
                        ? quiet
                        : "border border-[#e6e6e6] bg-white dark:border-[#555] dark:bg-[#2c2c2c]"
                    )}
                  >
                    {i(name, 14)}
                  </span>
                )
              )}
            </span>
            <span className={small}>Dimensions</span>
            <span className="flex items-center gap-1.5">
              {fgField("W", "248")}
              {fgField("H", "112")}
              {i("aspect-ratio", 15)}
            </span>
            <span className="mt-2 flex items-center gap-2">
              {i("square-check", 16)}
              Clip content
            </span>
          </div>
          <div className={cn("border-b px-3 pb-2.5", rule)}>
            <span className={head}>
              <span className="flex-1">Appearance</span>
              {i("eye", 14)}
              {i("droplet", 14)}
            </span>
            <span className="flex gap-1.5 pr-5.5">
              <span className={cn(small, "flex-1 pt-0")}>Opacity</span>
              <span className={cn(small, "flex-1 pt-0")}>Corner radius</span>
            </span>
            <span className="flex items-center gap-1.5">
              {fgField(i("grid-dots", 13), "100%")}
              {fgField(i("scan", 13), "0")}
              {i("maximize", 15)}
            </span>
          </div>
          <div className={cn("border-b px-3 pb-2.5", rule)}>
            <span className={head}>
              <span className="flex-1">Fill</span>
              {i("grid-circles", 14)}
              {i("plus", 14)}
            </span>
            <span className="flex items-center gap-2">
              <span className={cn(FG_FIELD, "flex-1 items-center gap-2 px-2")}>
                <span className="size-3.5 rounded-sm bg-[#f6e7c8] ring-1 ring-black/10" />
                <span className="flex-1">F6E7C8</span>
                100
                <span className={quiet}>%</span>
              </span>
              {i("eye", 14)}
              {i("minus", 14)}
            </span>
          </div>
          {["Stroke", "Effects", "Layout guide", "Export"].map((name) => (
            <span
              key={name}
              className={cn(
                "flex h-8.5 items-center justify-between border-b px-3 font-medium",
                rule,
                quiet
              )}
            >
              {name}
              {i("plus", 14)}
            </span>
          ))}
        </div>
      </div>
    </AppWindow>
  )
}

/* -------------------------------------------------------------------- Gmail */

const GM_SIDE = [
  ["inbox", "Inbox", "12"],
  ["star", "Starred", ""],
  ["clock", "Snoozed", ""],
  ["send-horizontal", "Sent", ""],
  ["file", "Drafts", "3"],
  ["shopping-bag", "Purchases", ""],
  ["chevron-down", "More", ""],
] as const

const GM_MAIL: readonly (readonly [
  from: string,
  subject: string,
  start: string,
  when: string,
  state?: "new" | "over",
  file?: readonly [icon: string, name: string],
  star?: boolean,
])[] = [
  [
    "Oban Ferry Desk",
    "Your 14:05 sailing is on time",
    "Check in closes half an hour before. Bring the car to lane 4.",
    "9:32",
    "new",
    undefined,
    true,
  ],
  [
    "Ines Ferrand",
    "Croissant test, batch nine",
    "The butter was still too cold, but look at the layers on this",
    "9:05",
    "new",
    ["image", "batch-nine.jpg"],
  ],
  [
    "Otto, me 4",
    "Saturday in Glen Coe",
    "I can drive if somebody brings the stove",
    "8:47",
    "over",
  ],
  [
    "Spare Room Radio",
    "Episode 41 is out",
    "This week, a man who restores cinema speakers in his kitchen",
    "8:12",
    "new",
  ],
  [
    "Sol Adeyemi",
    "Invoice for the sound check",
    "Attached. No rush, end of the month is fine",
    "7:58",
    undefined,
    ["file-text", "invoice-118.pdf"],
  ],
  [
    "Yara Haddad",
    "Cuttings, if you want them",
    "The philodendron has gone mad again. Four spare, come and choose",
    "20 Dec",
    undefined,
    undefined,
    true,
  ],
  [
    "Emil Strand",
    "Re: boots or trainers",
    "Boots. It rained all week up there",
    "20 Dec",
  ],
  [
    "The Low Chairs",
    "Tickets for March",
    "Your order is confirmed. Doors open at seven",
    "19 Dec",
    undefined,
    ["file-text", "tickets.pdf"],
  ],
  [
    "Dentist",
    "Reminder for 5 January",
    "Reply YES to confirm, or call us to move it",
    "19 Dec",
  ],
]

function gmail(i: DrawIcon) {
  const quiet = "text-[#5f6368] dark:text-[#a4a9af]"
  return (
    <BrowserWindow bar={browserBar(i, "mail.google.com")}>
      <div className="flex h-full flex-col bg-[#f6f8fc] text-sm text-[#1f1f1f] dark:bg-[#111316] dark:text-[#e3e3e3]">
        <div className="flex h-15 shrink-0 items-center pr-4">
          <span className="flex w-50 items-center gap-4 pl-5 min-[90rem]:w-56">
            {i("menu", 21, quiet)}
            <span className="flex items-center gap-2">
              <GmailLogo className="h-6 w-7.5" />
              <span className={cn("text-[21px]", quiet)}>Gmail</span>
            </span>
          </span>
          <span
            className={cn(
              "flex h-11 w-100 items-center gap-3 rounded-full bg-[#e9eef6] px-4 text-base min-[90rem]:w-170 dark:bg-[#23272d]",
              quiet
            )}
          >
            {i("search", 20)}
            <span className="flex-1">Search mail</span>
            {i("sliders-horizontal", 20)}
          </span>
          <span className={cn("ml-auto flex items-center gap-4.5", quiet)}>
            {i("circle-question", 21)}
            {i("settings", 21)}
            <span className="flex h-9 items-center rounded-full bg-[#d3e3fd] px-5 font-medium text-[#041e49] dark:bg-[#1f3a5f] dark:text-[#d6e4fb]">
              Upgrade
            </span>
            {i("grip", 21)}
            <Person name="mara" className="size-8" />
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          <div className="w-50 shrink-0 pr-3 min-[90rem]:w-56">
            <span className="mb-4 ml-2 flex h-13 w-34 items-center gap-3 rounded-2xl bg-[#c2e7ff] px-4 font-medium text-[#001d35] dark:bg-[#0b4a72] dark:text-[#d3ecff]">
              {i("pen", 20)}
              Compose
            </span>
            {GM_SIDE.map(([icon, label, count], k) => (
              <span
                key={label}
                className={cn(
                  "flex h-8.5 items-center gap-4 rounded-r-full pr-4 pl-5.5",
                  !k &&
                    "bg-[#d3e3fd] font-bold text-[#001d35] dark:bg-[#1f3a5f] dark:text-[#d6e4fb]"
                )}
              >
                {i(icon, 18, k ? quiet : undefined, !k)}
                <span className="flex-1">{label}</span>
                <span className="text-xs">{count}</span>
              </span>
            ))}
            <span className="mt-4 mb-1 flex items-center justify-between pr-4 pl-5.5 text-base font-medium">
              Labels
              {i("plus", 18, quiet)}
            </span>
            {["Ferries", "Bakery", "Glen Coe", "Home", "Work"].map((label) => (
              <span
                key={label}
                className="flex h-8.5 items-center gap-4 pl-5.5"
              >
                {i("tag-horizontal-end", 18, quiet, true)}
                {label}
              </span>
            ))}
          </div>

          <div className="mb-3 flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#1b1d21]">
            <div
              className={cn(
                "flex h-12 shrink-0 items-center gap-4.5 border-b border-black/8 px-4 dark:border-white/10",
                quiet
              )}
            >
              <span className="flex items-center">
                {i("square", 18)}
                {i("caret-down", 14, undefined, true)}
              </span>
              {i("rotate-cw", 18)}
              {i("more-vertical", 18)}
              <span className="ml-auto text-xs">1 to 50 of 1,204</span>
              {i("chevron-left", 18, "opacity-40")}
              {i("chevron-right", 18)}
              {["text-align-justify", "keyboard"].map((name) => (
                <span key={name} className="flex items-center gap-0.5">
                  {i(name, 18)}
                  {i("caret-down", 14, undefined, true)}
                </span>
              ))}
            </div>
            {GM_MAIL.map(
              ([from, subject, start, when, state, file, star], k) => (
                <div
                  key={subject}
                  className={cn(
                    "flex shrink-0 gap-3 border-b border-black/6 px-4 leading-10 whitespace-nowrap dark:border-white/7 [&>svg]:mt-2.75",
                    state === "new"
                      ? "font-bold"
                      : "bg-[#f2f6fc]/70 dark:bg-white/3",
                    state === "over" &&
                      "relative z-1 bg-white font-bold shadow-[0_2px_6px_rgb(60_64_67/0.28)] dark:bg-[#26292e]",
                    k > 6 && "max-[90rem]:hidden"
                  )}
                >
                  {i("square", 17, "text-[#b4b8bd] dark:text-[#6b7178]")}
                  {i(
                    "star",
                    18,
                    star
                      ? "text-[#f4b400]"
                      : "text-[#b4b8bd] dark:text-[#6b7178]",
                    star
                  )}
                  <span className="w-32 shrink-0 truncate min-[90rem]:w-44">
                    {from}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">
                      {subject}
                      <span className={cn("font-normal", quiet)}>
                        {" "}
                        · {start}
                      </span>
                    </span>
                    {file && (
                      <span
                        className={cn(
                          "mb-2.5 flex h-7 w-fit items-center gap-1.5 rounded-full border border-black/15 px-3 text-xs font-normal dark:border-white/20",
                          quiet
                        )}
                      >
                        {i(file[0], 15, "text-[#d93025]")}
                        {file[1]}
                      </span>
                    )}
                  </span>
                  {state === "over" ? (
                    <span
                      className={cn("flex h-10 items-center gap-3.5", quiet)}
                    >
                      {["archive", "bin", "mail-open", "clock"].map((name) => (
                        <span key={name}>{i(name, 18)}</span>
                      ))}
                    </span>
                  ) : (
                    <span className="text-xs leading-10">{when}</span>
                  )}
                </div>
              )
            )}
            <div
              className={cn(
                "mt-auto flex items-end justify-between px-4 pb-4 text-xs",
                quiet
              )}
            >
              <span className="w-48">
                <span className="mb-2 block h-1.5 rounded-full bg-black/12 dark:bg-white/15">
                  <span className="block h-full w-1/5 rounded-full bg-current" />
                </span>
                <span className="flex items-center gap-2">
                  20% of 15 GB used
                  {i("square-arrow-up-right", 16)}
                </span>
              </span>
              <span>Terms · Privacy · Program Policies</span>
              <span className="whitespace-nowrap">
                Last account activity: 4 minutes ago
              </span>
            </div>
          </div>

          <div
            className={cn(
              "flex w-14 shrink-0 flex-col items-center gap-7 pt-4",
              quiet
            )}
          >
            {i("calendar-days", 20, "text-[#1a73e8]")}
            {i("lightbulb", 20, "text-[#f9ab00]", true)}
            {i("circle-check", 20, "text-[#1a73e8]", true)}
            {i("user", 20, "text-[#1a73e8]", true)}
            <span className="h-px w-5 bg-current opacity-30" />
            {i("plus", 20)}
            {i("chevron-right", 18, "mt-auto mb-5")}
          </div>
        </div>
      </div>
    </BrowserWindow>
  )
}

export const MORE_DESKTOP = {
  chatgpt: {
    alt: "A ChatGPT conversation about two hours in Copenhagen",
    draw: chatgpt,
    frame: (i) => browserBar(i, ""),
  },
  figma: {
    alt: "A Figma file with two screens of a ferry ticket app",
    draw: figma,
  },
  gmail: {
    alt: "A Gmail inbox, with its labels and side panel",
    draw: gmail,
    frame: (i) => browserBar(i, ""),
  },
} satisfies Record<string, AppScene>
