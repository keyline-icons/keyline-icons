import type { ReactNode } from "react"

import {
  Caption,
  Face,
  Middle,
  Panel,
  Photo,
  Press,
  Tile,
  Two,
  range,
  type Scene,
} from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/** What went out on each day of December so far. */
const SPENT = [
  38, 22, 64, 12, 91, 45, 30, 18, 76, 54, 26, 148, 33, 61, 84, 41, 133, 97, 211,
  48,
]

/* Built around the bank card. */
const finance: Scene = {
  alt: "A bank account: the card, the balance, this month's spending and four payments",
  draw: (i) => (
    <Middle className="gap-4">
      <Panel className="w-80 p-2.5">
        <div className="relative h-46 overflow-hidden rounded-xl bg-[#78b994] text-[#12241a]">
          <svg
            viewBox="0 0 300 184"
            preserveAspectRatio="xMaxYMax slice"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            {[
              [150, "#86c5a2"],
              [116, "#93cfae"],
              [82, "#a3d9bb"],
              [48, "#b6e4ca"],
            ].map(([r, fill]) => (
              <circle key={r} cx="268" cy="174" r={r} fill={fill as string} />
            ))}
          </svg>
          <span className="absolute top-4 left-4">{i("card-chip", 32)}</span>
          <span className="absolute top-4 right-4 text-sm font-semibold">
            Pennyworth
          </span>
          <span className="absolute bottom-4 left-4 leading-tight">
            <span className="block text-xl font-semibold tracking-tight">
              4821
            </span>
            <span className="text-xs">Mara Holm</span>
          </span>
        </div>
        <div className="flex items-baseline justify-between px-2 pt-4">
          <span className="text-3xl font-semibold tracking-tight tabular-nums">
            €4,286
            <span className="text-xl text-muted-foreground">.50</span>
          </span>
          <span className="text-[13px] text-muted-foreground">
            Main account
          </span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {[
            ["hand-coins", "Pay"],
            ["wallet", "Top up"],
            ["piggy-bank", "Save"],
            ["credit-card", "Cards"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-16 flex-col items-center justify-center gap-1.5 rounded-xl text-xs font-medium",
                k ? "bg-muted" : "bg-foreground text-background"
              )}
            >
              {i(icon!, 20)} {label}
            </span>
          ))}
        </div>
      </Panel>
      <div className="w-72 @max-xl:hidden">
        <Caption end="€1,332 spent">December</Caption>
        <div className="mt-3 flex h-18 items-end gap-0.75">
          {range(31).map((k) => (
            <span
              key={k}
              style={{ height: SPENT[k] ? 6 + SPENT[k]! / 3.4 : 4 }}
              className={cn(
                "flex-1 rounded-xs",
                k === 18
                  ? "bg-sc-amber"
                  : SPENT[k]
                    ? "bg-foreground/35"
                    : "bg-foreground/10"
              )}
            />
          ))}
        </div>
        <ul className="mt-5 space-y-1.5">
          {(
            [
              ["banknote", "Salary", "Thursday", "+€2,950", "text-sc-green"],
              [
                "coins",
                "Lunch, split four ways",
                "Today",
                "+€25.50",
                "text-sc-amber",
              ],
              ["wallet-cards", "Rail pass", "Today", "-€64.00", "text-sc-blue"],
              [
                "treasure",
                "Lapland fund",
                "Monday",
                "-€60.00",
                "text-sc-violet",
              ],
            ] as const
          ).map(([icon, title, sub, sum, ink]) => (
            <li
              key={icon}
              className="flex items-center gap-2.5 rounded-xl bg-background p-2 pr-3"
            >
              <Tile className={ink}>{i(icon, 19)}</Tile>
              <Two title={title} sub={sub} />
              <span className="text-[13px] font-medium tabular-nums">
                {sum}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Middle>
  ),
}

/** The torn edge of a till receipt, as a clip path 16 teeth wide. */
const TORN = `polygon(0 0,100% 0,100% calc(100% - 7px),${range(32)
  .map(
    (k) =>
      `${(100 - ((k + 1) * 100) / 32).toFixed(2)}% ${k % 2 ? "calc(100% - 7px)" : "100%"}`
  )
  .join(",")})`

/* Built around the order and its receipt. */
const food: Scene = {
  alt: "A café order: six things to tap and the receipt for what was picked",
  draw: (i) => (
    <Middle className="gap-5">
      <div className="grid w-full max-w-96 grid-cols-3 gap-2.5 @max-xl:grid-cols-2">
        {(
          [
            ["coffee", "Flat white", "€4.20", "text-sc-amber", 2],
            ["croissant", "Croissant", "€3.60", "text-sc-amber", 1],
            ["soup", "Tomato soup", "€8.50", "text-sc-red", 1],
            ["salad", "Green salad", "€9.00", "text-sc-green", 0],
            ["cake", "Plum cake", "€5.40", "text-sc-violet", 0],
            ["hot-tea", "Mint tea", "€3.80", "text-sc-green", 0],
          ] as const
        ).map(([icon, name, price, ink, count]) => (
          <div
            key={icon}
            className={cn(
              "relative flex h-38 flex-col justify-between rounded-2xl bg-background p-3.5 @max-xl:h-33",
              !!count && "ring-2 ring-foreground"
            )}
          >
            <span className={ink}>{i(icon, 44)}</span>
            <Two title={name} sub={price} className="flex-none" />
            {!!count && (
              <span className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
                {count}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="w-58 drop-shadow-[0_10px_20px_rgb(20_20_22/0.12)] @max-xl:hidden">
        <div
          style={{ clipPath: TORN }}
          className="bg-background px-5 pt-6 pb-8"
        >
          <div className="flex flex-col items-center">
            {i("utensils", 26)}
            <span className="mt-2 text-sm font-semibold">Larder</span>
            <span className="text-xs text-muted-foreground">
              Table 7, by the window
            </span>
          </div>
          <div className="my-4 border-t border-dashed border-foreground/25" />
          <ul className="space-y-2 font-mono text-xs">
            {[
              ["2 Flat white", "8.40"],
              ["1 Croissant", "3.60"],
              ["1 Tomato soup", "8.50"],
            ].map(([item, sum]) => (
              <li key={item} className="flex justify-between">
                <span>{item}</span>
                <span>{sum}</span>
              </li>
            ))}
          </ul>
          <div className="my-4 border-t border-dashed border-foreground/25" />
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-xs">Total</span>
            <span className="text-xl font-semibold tracking-tight">€20.50</span>
          </div>
          <Press solid className="mt-4 h-10 w-full rounded-xl">
            {i("chef-hat", 17)} Send to kitchen
          </Press>
        </div>
      </div>
    </Middle>
  ),
}

/* Built around the branch that leaves main and comes back. */
const git: Scene = {
  alt: "A pull request, with its commits drawn as a branch leaving main and joining it again",
  draw: (i) => (
    <Middle>
      <Panel className="w-full max-w-156">
        {/* One column for the drawings, its middle at 34, and one for the words
            at 80: the tile, main's line and the check all sit on the first. */}
        <div className="flex items-center gap-7 p-4">
          <Tile className="bg-sc-green/15 text-sc-green">
            {i("git-pull-request", 20)}
          </Tile>
          <Two
            title="Read half tides too"
            sub={
              <span className="flex items-center gap-1">
                {i("git-branch", 13)} half-tides into main
              </span>
            }
          />
          <span className="flex items-center gap-3 font-mono text-xs @max-xl:hidden">
            <span className="flex items-center gap-1 text-muted-foreground">
              {i("git-fork", 15)} 3
            </span>
            <span className="flex items-center gap-1.5">
              {i("diff", 15, "text-muted-foreground")}
              <span className="text-sc-green">+12</span>
              <span className="text-sc-red">-4</span>
            </span>
          </span>
        </div>
        <div className="relative border-y">
          <svg
            width="80"
            height="240"
            className="absolute top-0 left-0"
            fill="none"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M34 0V240" className="stroke-sc-blue" />
            <path
              d="M34 20H48a10 10 0 0 1 10 10V170a10 10 0 0 1 -10 10H34"
              className="stroke-sc-violet"
            />
            {(
              [
                [34, 20, 0],
                [58, 60, 1],
                [58, 100, 1],
                [58, 140, 1],
                [34, 180, 0],
                [34, 220, 0],
              ] as const
            ).map(([x, y, side]) => (
              <circle
                key={y}
                cx={x}
                cy={y}
                r="5.5"
                className={cn(
                  "fill-background",
                  side ? "stroke-sc-violet" : "stroke-sc-blue"
                )}
              />
            ))}
          </svg>
          {(
            [
              ["This merges here", "git-merge", "", ""],
              [
                "Cover the last tide of the day",
                "git-commit-horizontal",
                "9d02e7b",
                "1 h",
              ],
              [
                "Read the half tides",
                "git-commit-horizontal",
                "77c1a90",
                "2 h",
              ],
              [
                "Start from the port's table",
                "git-commit-horizontal",
                "51be33d",
                "3 h",
              ],
              ["Branch off", "git-branch-plus", "0e6f8aa", "1 d"],
              ["Show the next tide", "git-commit-horizontal", "c8d2214", "2 d"],
            ] as const
          ).map(([message, icon, hash, when], k) => (
            <div
              key={message}
              className={cn(
                "flex h-10 items-center gap-2.5 pr-4 pl-20 text-[13px]",
                !k && "bg-muted font-medium"
              )}
            >
              {i(icon, 17, "text-muted-foreground")}
              <span className="min-w-0 flex-1 truncate">{message}</span>
              <span className="font-mono text-[11px] text-muted-foreground @max-xl:hidden">
                {hash}
              </span>
              <span className="w-8 text-right font-mono text-[11px] text-muted-foreground">
                {when}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2.5 p-3 pl-4">
          <span className="flex items-center gap-7 text-[13px] font-medium text-sc-green">
            <span className="flex w-9 justify-center">
              {i("git-check", 20)}
            </span>
            3 checks passed
          </span>
          <Press className="ml-auto @max-xl:hidden">
            {i("git-compare", 16)} Compare
          </Press>
          <Press solid className="@max-xl:ml-auto">
            {i("git-merge", 16)} Merge
          </Press>
        </div>
      </Panel>
    </Middle>
  ),
}

/** An arc of a watch's ring, from and to in turns from the top. */
function arc(r: number, from: number, to: number) {
  const at = (turn: number) => {
    const a = (turn - 0.25) * 2 * Math.PI
    return `${+(r * Math.cos(a)).toFixed(1)} ${+(r * Math.sin(a)).toFixed(1)}`
  }
  return `M${at(from)}A${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${at(to)}`
}

/** The end of an arc, for the icon that rides on it. */
function tip(r: number, turn: number): [number, number] {
  const a = (turn - 0.25) * 2 * Math.PI
  return [+(r * Math.cos(a)).toFixed(1), +(r * Math.sin(a)).toFixed(1)]
}

/** A watch on its strap, black in both themes as the glass is. */
function Watch({
  strap,
  className,
  children,
}: {
  strap: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("relative w-50 shrink-0", className)}>
      <span
        className={cn(
          "absolute -top-32 bottom-[calc(50%+60px)] left-1/2 w-39 -translate-x-1/2 [clip-path:polygon(9%_0,91%_0,100%_100%,0_100%)]",
          strap
        )}
      />
      <span
        className={cn(
          "absolute top-[calc(50%+60px)] -bottom-32 left-1/2 w-39 -translate-x-1/2 [clip-path:polygon(0_0,100%_0,91%_100%,9%_100%)]",
          strap
        )}
      />
      <span className="absolute top-16 -right-1.5 h-10 w-3 rounded-r-md bg-[#3a3a40]" />
      <div className="relative rounded-[52px] bg-[#3a3a40] p-1 shadow-[0_18px_40px_rgb(20_20_22/0.22)]">
        <div className="flex h-60 flex-col rounded-[48px] bg-black px-5 py-5 text-white">
          {children}
        </div>
      </div>
    </div>
  )
}

/** Figures along the foot of a watch, with a hairline between. */
function Foot({ stats }: { stats: readonly (readonly [string, string])[] }) {
  return (
    <span className="mt-auto flex divide-x divide-white/20">
      {stats.map(([label, value]) => (
        <span key={label} className="flex-1 text-center">
          <span className="block text-[9px] font-semibold tracking-wide text-white/60 uppercase">
            {label}
          </span>
          <span className="block text-[15px] leading-tight font-semibold tabular-nums">
            {value}
          </span>
        </span>
      ))}
    </span>
  )
}

/* Built around the same wrist three times: pills, the day, the night. */
const health: Scene = {
  alt: "Three watch faces: pills taken, heart, breath and temperature, and a night's sleep as rings",
  draw: (i) => (
    <div className="absolute inset-0 flex items-center justify-center gap-8 overflow-hidden bg-[#c9d8ec] dark:bg-[#222c3a]">
      <Watch strap="bg-[#4f7f68]" className="@max-xl:hidden">
        <span className="flex items-center justify-between text-[15px] font-medium">
          <span className="flex items-center gap-1.5 text-[#8fd6ab]">
            {i("pill-bottle", 17)} Pills
          </span>
          16:38
        </span>
        <svg
          viewBox="-64 -64 128 128"
          className="mx-auto mt-2 size-31"
          fill="none"
          strokeWidth="17"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={arc(54, 0.06, 0.273)} stroke="#49b277" />
          <path d={arc(54, 0.393, 0.607)} stroke="#49b277" />
          <path d={arc(54, 0.727, 0.94)} stroke="#1f3a2b" />
          <g transform="translate(-21 -21)">
            {i("pill", 42, "text-[#8fd6ab]")}
          </g>
        </svg>
        <Foot
          stats={[
            ["Taken", "2 of 3"],
            ["Next", "20:00"],
          ]}
        />
      </Watch>
      <Watch strap="bg-[#31456b]" className="@max-xl:scale-125">
        <span className="text-right text-[13px] leading-none font-semibold">
          <span className="text-[#ff7a68]">SUN</span> 20
        </span>
        <span className="mt-1 text-right text-[50px] leading-none font-medium tracking-tight tabular-nums">
          16:38
        </span>
        <span className="mt-3.5 flex items-center gap-2 text-[15px] font-semibold">
          {i("stethoscope", 20, "text-[#7fb0e6]")} Dr Holm
        </span>
        <span className="mt-0.5 text-[13px] text-white/70">
          Tomorrow at 9:20
        </span>
        <span className="mt-auto flex justify-between">
          {(
            [
              ["heart-pulse", "62", 0.52, "#ff7a68"],
              ["lungs", "14", 0.7, "#7cc79a"],
              ["thermometer", "36.6", 0.6, "#f0b463"],
            ] as const
          ).map(([icon, value, full, ink]) => (
            <span
              key={icon}
              style={{ color: ink }}
              className="flex flex-col items-center gap-1"
            >
              <svg
                viewBox="-24 -24 48 48"
                className="size-11.5"
                fill="none"
                strokeWidth="5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={arc(21, 0.12, 0.88)}
                  transform="rotate(180)"
                  stroke="currentColor"
                  opacity="0.28"
                />
                <path
                  d={arc(21, 0.12, 0.12 + 0.76 * full)}
                  transform="rotate(180)"
                  stroke="currentColor"
                />
                <g transform="translate(-10 -10)">{i(icon, 20)}</g>
              </svg>
              <span className="text-xs leading-none font-semibold text-white tabular-nums">
                {value}
              </span>
            </span>
          ))}
        </span>
      </Watch>
      <Watch strap="bg-[#d9a27c]" className="@max-xl:hidden">
        <span className="flex items-center justify-between text-[15px] font-medium">
          <span className="text-[#b69be8]">Slept 7:42</span>
          16:38
        </span>
        <svg
          viewBox="-64 -64 128 128"
          className="mx-auto mt-2 size-31"
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {(
            [
              [55, 0.9, "#b69be8", "brain-side"],
              [39, 0.66, "#7fb0e6", "lungs"],
              [23, 0.48, "#ff7a68", "heart-pulse"],
            ] as const
          ).map(([r, full, ink, icon]) => {
            const [x, y] = tip(r, full)
            return (
              <g key={r}>
                <circle r={r} stroke={ink} opacity="0.24" />
                <path d={arc(r, 0, full)} stroke={ink} />
                <g transform={`translate(${x - 6} ${y - 6})`}>
                  {i(icon, 12, "text-black")}
                </g>
              </g>
            )
          })}
        </svg>
        <Foot
          stats={[
            ["Light", "4:20"],
            ["Deep", "1:32"],
            ["Dream", "1:50"],
          ]}
        />
      </Watch>
    </div>
  ),
}

/* Built around the room, and what comes with it. */
const home: Scene = {
  alt: "A flat to rent for three nights: its photos, what is in it, and the price",
  draw: (i) => (
    <Panel className="absolute inset-x-8 top-7 -bottom-6 p-3 @max-xl:inset-x-4 @max-xl:top-5">
      <div className="relative grid h-55 grid-cols-[1.75fr_1fr_1fr] grid-rows-2 gap-1.5 overflow-hidden rounded-xl @max-xl:h-42 @max-xl:grid-cols-1">
        {["stay-sofa", "stay-window", "stay-chair", "monstera", "lamp"].map(
          (name, k) => (
            <span
              key={name}
              className={cn(
                "relative overflow-hidden",
                k ? "@max-xl:hidden" : "row-span-2"
              )}
            >
              <Photo name={name} className="absolute inset-0" />
            </span>
          )
        )}
        <span className="absolute top-3 left-3 flex h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 text-xs font-medium text-black shadow-sm">
          {i("window", 16)} Harbour view
        </span>
        <span className="absolute top-3 left-[calc(46.6%-3.1rem)] flex size-9 items-center justify-center rounded-full bg-white text-[#d4584a] shadow-sm @max-xl:right-3 @max-xl:left-auto">
          {i("heart", 19, undefined, true)}
        </span>
      </div>
      <div className="flex items-start gap-7 px-2 pt-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xl font-semibold tracking-tight">
                The green flat
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                {i("star", 15, "text-sc-amber", true)}
                <span className="font-medium text-foreground">4.92</span> Turku,
                sleeps four
              </p>
            </div>
            <Face name="Mara" tone="green" className="size-10" />
          </div>
          <div className="mt-5 grid grid-cols-4 gap-y-4 @max-xl:mt-4 @max-xl:gap-y-3">
            {[
              ["bed-double", "Two beds"],
              ["bath", "Bath"],
              ["sofa", "Sofa bed"],
              ["oven", "Oven"],
              ["washing-machine", "Washer"],
              ["refrigerator", "Fridge"],
              ["heater", "Heating"],
              ["door", "Own door"],
            ].map(([icon, label]) => (
              <span
                key={icon}
                className="flex flex-col items-center gap-1.5 text-xs"
              >
                {i(icon!, 26)} {label}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t pt-3 @xl:hidden">
            <span>
              <span className="text-xl font-semibold tracking-tight">€118</span>{" "}
              <span className="text-[13px] text-muted-foreground">a night</span>
            </span>
            <Press solid className="h-10 px-5">
              Reserve
            </Press>
          </div>
        </div>
        <div className="relative z-10 -mt-16 w-60 shrink-0 rounded-2xl bg-background p-4 shadow-[0_2px_4px_rgb(20_20_22/0.06),0_14px_40px_rgb(20_20_22/0.18)] @max-xl:hidden dark:ring-1 dark:ring-white/10">
          <p className="flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold tracking-tight">€118</span>
            <span className="text-[13px] text-muted-foreground">a night</span>
          </p>
          <div className="mt-3 grid grid-cols-2 rounded-xl bg-muted text-[13px] font-medium">
            {[
              ["Arrive", "Fri 8 Jan"],
              ["Leave", "Mon 11 Jan"],
            ].map(([label, day], k) => (
              <span
                key={label}
                className={cn("px-3 py-2", k && "border-l-2 border-background")}
              >
                <span className="block text-[11px] font-normal text-muted-foreground">
                  {label}
                </span>
                {day}
              </span>
            ))}
          </div>
          <p className="mt-3 flex justify-between text-[13px]">
            <span className="text-muted-foreground">Three nights</span>
            <span className="font-medium">€354</span>
          </p>
          <Press solid className="mt-3 h-11 w-full rounded-xl text-sm">
            Reserve
          </Press>
        </div>
      </div>
    </Panel>
  ),
}

/** One key, pressed or not. */
function Key({
  down,
  className,
  children,
}: {
  down?: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      className={cn(
        "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-xl font-medium",
        down
          ? "translate-y-1 bg-sc-blue text-white dark:text-black"
          : "bg-background shadow-[0_4px_0_var(--border)]",
        className
      )}
    >
      {children}
    </span>
  )
}

/* Built around the two keys being held down. */
const keyboard: Scene = {
  alt: "The bottom rows of a keyboard with command and space held down, and the search box they open",
  draw: (i) => (
    <>
      <Panel className="absolute top-7 left-1/2 z-10 w-124 max-w-[calc(100%-2rem)] -translate-x-1/2 p-2 @max-xl:top-20">
        <div className="flex h-11 items-center gap-3 px-3 text-[15px]">
          {i("search", 19, "text-muted-foreground")}
          <span className="flex-1 text-muted-foreground">
            Search everywhere
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            {i("command", 15)} {i("space", 15)}
          </span>
        </div>
        {[
          ["Open last window", "option", "command"],
          ["Close", "escape", ""],
        ].map(([label, one, two], k) => (
          <div
            key={label}
            className={cn(
              "flex h-10 items-center gap-1 rounded-xl px-3 text-[13px]",
              !k && "bg-muted"
            )}
          >
            <span className="flex-1">{label}</span>
            {[one, two].filter(Boolean).map((name) => (
              <span
                key={name}
                className="flex size-6 items-center justify-center rounded-md bg-background ring-1 ring-foreground/10"
              >
                {i(name!, 14)}
              </span>
            ))}
          </div>
        ))}
      </Panel>
      {/* Wider than the stage, so it reads as the near end of a keyboard. */}
      <div className="absolute bottom-5 left-1/2 flex w-205 origin-bottom -translate-x-1/2 flex-col gap-3 @max-xl:bottom-10 @max-xl:scale-[0.62]">
        <div className="flex gap-3">
          <Key className="w-28">{i("escape", 28)}</Key>
          {[..."QWERTY"].map((letter) => (
            <Key key={letter}>{letter}</Key>
          ))}
          <Key className="flex-1">{i("delete-forward", 28)}</Key>
        </div>
        <div className="flex gap-3">
          {[..."ASDFGHJKL"].map((letter) => (
            <Key key={letter} className="flex-1">
              {letter}
            </Key>
          ))}
        </div>
        <div className="flex gap-3">
          <Key className="w-28">{i("alt", 28)}</Key>
          <Key>{i("option", 28)}</Key>
          <Key down className="w-26">
            {i("command", 28)}
          </Key>
          <Key down className="flex-1">
            {i("space", 30)}
          </Key>
          <Key className="w-26">{i("command", 28)}</Key>
          <Key className="w-28">{i("option", 28)}</Key>
        </div>
      </div>
    </>
  ),
}

/* Built around a page with one signature on it and one missing. */
const law: Scene = {
  alt: "A lease signed by one person and waiting for the other",
  draw: (i) => (
    <Middle className="items-start gap-6 pt-9">
      <div className="h-120 w-84 shrink-0 rounded-t-lg bg-background px-8 pt-8 shadow-[0_14px_36px_rgb(20_20_22/0.1)]">
        <div className="flex items-center justify-between">
          {i("scale", 30)}
          <span className="font-mono text-[10.5px] text-muted-foreground">
            2 of 2
          </span>
        </div>
        <p className="mt-4 text-xl font-semibold tracking-tight">
          Studio lease, Dock Street
        </p>
        <div className="mt-4 space-y-2">
          {["w-full", "w-11/12", "w-full", "w-2/3"].map((w, k) => (
            <span
              key={k}
              className={cn("block h-1.5 rounded-full bg-foreground/10", w)}
            />
          ))}
        </div>
        <p className="-mx-2 mt-5 rounded-md bg-sc-amber/20 px-2 py-1.5 text-[13px] leading-snug">
          Work made in the studio stays with the person who made it.
        </p>
        <div className="mt-5 space-y-2">
          {["w-full", "w-5/6"].map((w) => (
            <span
              key={w}
              className={cn("block h-1.5 rounded-full bg-foreground/10", w)}
            />
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <svg
              viewBox="0 0 120 48"
              className="h-12 w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 34C14 10 26 4 26 14S12 44 18 40 36 18 40 22 34 38 42 34 54 18 58 24 54 38 62 32 72 14 78 22 72 40 82 34 96 24 114 28"
                className="stroke-sc-blue"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="block border-t pt-1.5 text-xs text-muted-foreground">
              Ines Duarte
            </span>
          </div>
          <div>
            <span className="flex h-12 items-center justify-center rounded-lg border border-dashed border-foreground/30 text-muted-foreground">
              {i("signature", 22)}
            </span>
            <span className="mt-0 block pt-1.5 text-xs text-muted-foreground">
              Otto Brandt
            </span>
          </div>
        </div>
      </div>
      <Panel className="mt-12 w-64 p-4 @max-xl:absolute @max-xl:right-4 @max-xl:bottom-4 @max-xl:left-4 @max-xl:mt-0 @max-xl:w-auto">
        <Caption end="1 of 2">Signed</Caption>
        <div className="mt-3 flex items-center gap-2.5">
          <Face name="Otto" tone="blue" />
          <Two title="Waiting for Otto" sub="Asked yesterday" />
        </div>
        <ul className="mt-4 space-y-3 border-t pt-4 text-[13px] @max-xl:hidden">
          {[
            ["copyright", "Your work", "Stays yours"],
            ["gavel", "Disputes", "Helsinki"],
            ["scale-unbalanced", "Notice", "60 days"],
          ].map(([icon, label, value]) => (
            <li key={icon} className="flex items-center gap-2.5">
              {i(icon!, 19)}
              <span className="flex-1">{label}</span>
              <span className="text-muted-foreground">{value}</span>
            </li>
          ))}
        </ul>
        <Press solid className="mt-4 h-10 w-full rounded-xl">
          {i("signature", 18)} Sign here
        </Press>
      </Panel>
    </Middle>
  ),
}

export const HOME_AND_WORK: Record<string, Scene> = {
  Finance: finance,
  "Food & Drink": food,
  Git: git,
  Health: health,
  Home: home,
  Keyboard: keyboard,
  Law: law,
}
