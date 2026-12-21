import { type AppScene, AppWindow, Lights, Person } from "@/components/apps/kit"
import type { DrawIcon } from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

const NAV = [
  ["square-pen", "New chat"],
  ["library-big", "Library"],
  ["git-pull-request", "Code Review"],
  ["at", "Plugins"],
  ["grid-circles", "More"],
] as const

const PROJECTS: readonly (readonly [
  folder: string,
  chats: readonly string[],
])[] = [
  [
    "tickets",
    [
      "Fix the boarding pass",
      "Add the winter timetable",
      "Show the wind on each sailing",
      "Speed up the seat map",
      "Translate the ticket emails",
    ],
  ],
  ["bakery-site", ["Move the menu to a table", "Compress the croissants"]],
  ["glen-coe-map", []],
  ["spare-room-radio", []],
]

/** The open chat's changed files, and the two under "Show 2 more files". */
const FILES: readonly (readonly [name: string, added: number, gone: number])[] =
  [
    ["boarding-pass.tsx", 61, 38],
    ["qr-code.ts", 112, 0],
    ["lane-badge.tsx", 24, 19],
  ]
const HIDDEN = [17, 6]

const sum = (side: 1 | 2) =>
  FILES.reduce((total, file) => total + file[side], HIDDEN[side - 1])

const change = (added: number, removed: number) => (
  <span className="whitespace-nowrap tabular-nums">
    <span className="text-[#178a3c] dark:text-[#4cc374]">+{added}</span>{" "}
    <span className="text-[#c0342b] dark:text-[#f07a72]">-{removed}</span>
  </span>
)

function codex(i: DrawIcon) {
  const quiet = "text-[#8a8a8a] dark:text-[#949494]"
  const rule = "border-black/8 dark:border-white/10"
  const row = "flex h-7 items-center gap-2.5 rounded-lg px-2"
  /** What Codex did between two paragraphs, on one grey line. */
  const did = (icon: string, text: string) => (
    <span className={cn("my-3 flex items-center gap-2.5", quiet)}>
      {i(icon, 17)}
      {text}
    </span>
  )
  return (
    <AppWindow className="flex bg-white text-[13px] text-[#1c1c1c] ring-black/10 dark:bg-[#181818] dark:text-[#ececec] dark:ring-white/15">
      <div className="flex w-52 shrink-0 flex-col bg-[#f9f9f9] px-2 dark:bg-[#212121]">
        <div className={cn("flex h-10 shrink-0 items-center px-1.5", quiet)}>
          <Lights />
          {i("panel-left", 16, "ml-3 mr-auto")}
          {i("chevron-left", 16)}
          {i("chevron-right", 16, "ml-3 opacity-40")}
        </div>
        <div className="mt-2 flex items-center px-2 pb-3">
          <span className="text-[17px] font-semibold">Codex</span>
          {i("chevron-down", 14, cn("mt-0.5 mr-auto ml-1", quiet))}
          {i("bell", 17, quiet)}
          {i("search", 17, cn("ml-3", quiet))}
        </div>
        {NAV.map(([icon, label]) => (
          <span key={label} className={row}>
            {i(icon, 17)}
            {label}
          </span>
        ))}
        <span className={cn("mt-3 mb-1 px-2", quiet)}>Projects</span>
        {PROJECTS.map(([folder, chats], project) => (
          <div key={folder} className="mb-1">
            <span className={row}>
              {i(chats.length ? "folder-open" : "folder", 17)}
              {folder}
            </span>
            {chats.map((chat, k) => (
              <span
                key={chat}
                className={cn(
                  row,
                  "pl-8.75",
                  !project && !k && "bg-black/6 dark:bg-white/10"
                )}
              >
                <span className="truncate">{chat}</span>
              </span>
            ))}
            {!project && (
              <span className={cn(row, "pl-8.75", quiet)}>Show more</span>
            )}
          </div>
        ))}
        <span className={cn("mt-2 flex items-center gap-1 px-2", quiet)}>
          Recents
          {i("chevron-right", 14)}
        </span>
        <span className="absolute bottom-0 left-0 flex h-12 w-52 items-center gap-2.5 bg-[#f9f9f9] px-4 dark:bg-[#212121]">
          <Person name="mara" className="size-6" />
          Mara Lind
        </span>
      </div>

      <div
        className={cn(
          "relative flex min-w-0 flex-1 flex-col border-l px-6",
          rule
        )}
      >
        <div className="z-1 -mx-6 flex h-10 shrink-0 items-center gap-1.5 bg-white px-3.5 font-medium dark:bg-[#181818]">
          Fix the boarding pass
          {i("chevron-down", 14, quiet)}
          {i("upload", 17, "ml-auto")}
        </div>
        <span className="absolute top-1/2 left-3 flex -translate-y-1/2 flex-col gap-2 max-[90rem]:hidden">
          {Array.from({ length: 14 }, (_, k) => (
            <span
              key={k}
              className={cn(
                "h-0.5 w-1.5 rounded-full bg-current",
                k < 11 && "opacity-25"
              )}
            />
          ))}
        </span>
        <div className="mx-auto flex min-h-0 w-full max-w-140 flex-1 flex-col justify-end overflow-hidden leading-5">
          <span
            className={cn(
              "flex h-8 w-fit shrink-0 items-center gap-2 self-end rounded-full border px-3 text-xs font-medium",
              rule
            )}
          >
            {i("code-xml", 15, quiet)}
            old-boarding-pass.html
          </span>
          <span className="mt-2 shrink-0 self-end rounded-2xl bg-[#f3f3f3] px-3.5 py-2 dark:bg-[#2b2b2b]">
            Here is the pass from the old app. Match it
          </span>
          <p className="mt-6">
            The old pass draws its code at a fixed size, which is why it scans
            on a cracked phone. Ours shrinks with the card. I will keep the size
            and let the card grow.
          </p>
          {did(
            "app-window-cursor",
            "Used the browser, read 5 files, searched files 7 times"
          )}
          <p>
            The code now holds 40 pixels at every width, and the lane moved out
            of the footer to sit beside the deck.
          </p>
          {did("pen", "Edited 5 files, ran 3 commands")}
          <p>
            One type error was left, in the lane badge. I am checking it again.
          </p>
          <div className={cn("mt-3.5 shrink-0 rounded-xl border", rule)}>
            <div className="flex items-center gap-3 p-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-black/4 dark:bg-white/8">
                {i("square-diff", 19)}
              </span>
              <span className="mr-auto leading-4.5">
                <span className="block font-medium">Edited 5 files</span>
                <span className="text-xs">{change(sum(1), sum(2))}</span>
              </span>
              <span className="flex items-center gap-1.5">
                Undo
                {i("arrow-u-turn-left", 15)}
              </span>
              <span className={cn("rounded-lg border px-2.5 py-1.5", rule)}>
                View changes
              </span>
            </div>
            <div className={cn("border-t px-2.5 py-1", rule)}>
              {FILES.map(([name, added, removed]) => (
                <span key={name} className="flex h-8 items-center">
                  <span className={quiet}>src/ticket/</span>
                  <span className="flex-1">{name}</span>
                  {change(added, removed)}
                </span>
              ))}
              <span className="flex h-8 items-center gap-1.5">
                Show 2 more files
                {i("chevron-down", 14)}
              </span>
            </div>
          </div>
          {did("square-terminal", "Ran a command")}
        </div>
        <div
          className={cn(
            "mx-auto mt-1 mb-3.5 w-full max-w-143 shrink-0 rounded-2xl border p-2.5 shadow-[0_4px_18px_rgb(0_0_0/0.05)]",
            rule
          )}
        >
          <span className={cn("block px-1 pt-0.5 pb-5", quiet)}>
            Work with Codex
          </span>
          <span className="flex items-center gap-3">
            {i("plus", 18)}
            <span className={cn("mr-auto", quiet)}>Approve for me</span>
            <span>
              6 Luna <span className={quiet}>Extra High</span>
            </span>
            {i("mic", 17)}
            <span className="flex size-7.5 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
              {i("play", 15, undefined, true)}
            </span>
          </span>
        </div>
      </div>

      <div
        className={cn("w-46 shrink-0 border-l px-3.5 min-[90rem]:w-58", rule)}
      >
        <div className="flex h-10 items-center font-medium">
          <span className="flex-1">Summary</span>
          <span className="mr-2 flex size-7 items-center justify-center rounded-full bg-black/5 dark:bg-white/10">
            {i("list-todo-circle", 16)}
          </span>
          {i("panel-right", 16)}
        </div>
        <span className={cn("mt-2 block", quiet)}>Changes</span>
        <span className="mt-2.5 flex items-center gap-2 whitespace-nowrap">
          {i("git-branch", 16)}
          <span className="flex-1 truncate">tickets · main</span>
          <span className="max-[90rem]:hidden">{change(408, 125)}</span>
        </span>
        <span className={cn("mt-5 flex items-center", quiet)}>
          <span className="flex-1">Sources</span>
          {i("plus", 17, "text-[#1c1c1c] dark:text-[#ececec]")}
        </span>
        {(
          [
            ["code-xml", "old-boarding-pass.html"],
            ["image", "pass-on-a-cracked-phone.png"],
            ["image", "lane-four-sign.jpg"],
            ["spline", "View all"],
          ] as const
        ).map(([icon, name], k) => (
          <span
            key={name}
            className={cn("mt-2.5 flex items-center gap-2.5", quiet, {
              "opacity-70": k === 3,
            })}
          >
            {i(icon, 16, "shrink-0")}
            <span className="truncate">{name}</span>
          </span>
        ))}
      </div>
    </AppWindow>
  )
}

export const CODEX: AppScene = {
  alt: "A Codex chat about a boarding pass, with five edited files",
  draw: codex,
}
