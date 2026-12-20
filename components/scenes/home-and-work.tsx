import type { ReactNode } from "react"

import {
  Caption,
  Face,
  Level,
  Middle,
  Panel,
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
        <div className="flex items-center gap-3 p-4">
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
            width="64"
            height="240"
            className="absolute top-0 left-3"
            fill="none"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M16 0V240" className="stroke-sc-blue" />
            <path
              d="M16 20C16 40 40 40 40 60V140C40 160 16 160 16 180"
              className="stroke-sc-violet"
            />
            {(
              [
                [16, 20, 0],
                [40, 60, 1],
                [40, 100, 1],
                [40, 140, 1],
                [16, 180, 0],
                [16, 220, 0],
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
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-sc-green">
            {i("git-check", 18)} 3 checks passed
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

/** Five beats, 92 units apart. */
const PULSE = `M0 44${range(5)
  .map((k) => `H${k * 92 + 26}l6-7 6 7h7l4 6 7-42 8 56 5-20h8l7-9 8 9`)
  .join("")}H460`

/* Built around a heartbeat. */
const health: Scene = {
  alt: "A health summary: the heart rate as a line, blood pressure, temperature and today's pills",
  draw: (i) => (
    <Middle>
      <div className="grid w-full max-w-156 grid-cols-4 gap-2.5">
        <Panel className="col-span-4 p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium">
              {i("heart-pulse", 20, "text-sc-red")} Heart
            </span>
            <span className="text-xs text-muted-foreground">Resting</span>
          </div>
          <div className="mt-2 flex items-center gap-6">
            <span className="text-5xl font-semibold tracking-tighter tabular-nums">
              62
              <span className="ml-1 text-sm font-normal tracking-normal text-muted-foreground">
                bpm
              </span>
            </span>
            <svg
              viewBox="0 0 460 76"
              preserveAspectRatio="xMinYMid slice"
              className="h-19 min-w-0 flex-1"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={PULSE}
                className="stroke-sc-red"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </Panel>
        {(
          [
            ["blood-pressure", "118/76", "Pressure", "text-sc-blue"],
            ["thermometer", "36.6°", "Temperature", "text-sc-amber"],
            ["lungs", "14", "Breaths a min", "text-sc-green"],
            ["brain", "7h 42m", "Slept", "text-sc-violet"],
          ] as const
        ).map(([icon, value, label, ink]) => (
          <div
            key={icon}
            className="rounded-2xl bg-background p-4 @max-xl:col-span-2 @max-xl:p-3"
          >
            {i(icon, 24, ink)}
            <span className="mt-4 block text-lg font-semibold tracking-tight tabular-nums @max-xl:mt-2">
              {value}
            </span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        ))}
        <div className="col-span-4 flex items-center gap-3 rounded-2xl bg-background p-3">
          <Tile>{i("pill-bottle", 20)}</Tile>
          <Two title="Iron and D" sub="Next at 20:00" />
          <div className="flex gap-1.5">
            {["8", "13", "20"].map((hour, k) => (
              <span
                key={hour}
                className={cn(
                  "flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium tabular-nums",
                  k < 2
                    ? "bg-sc-green/15 text-sc-green"
                    : "bg-muted text-muted-foreground",
                  !k && "@max-xl:hidden"
                )}
              >
                {i("pill", 16, undefined, k < 2)} {hour}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Middle>
  ),
}

/* Built around the plan of a flat, with one room lit. */
const home: Scene = {
  alt: "The plan of a flat with its furniture, the living room lamp switched on",
  draw: (i) => (
    <>
      <div className="absolute top-1/2 left-7 h-86 w-118 -translate-y-1/2 @max-xl:top-4 @max-xl:left-2 @max-xl:origin-top-left @max-xl:translate-y-0 @max-xl:scale-66">
        <svg viewBox="-4 -4 478 348" className="size-full" aria-hidden="true">
          <rect width="470" height="340" className="fill-background" />
          <path d="M0 0H280V200H0z" className="fill-sc-amber/10" />
          <circle cx="52" cy="54" r="46" className="fill-sc-amber/20" />
          <circle cx="52" cy="54" r="30" className="fill-sc-amber/25" />
          <path
            d="M0 0H470V340H0zM280 0V60M280 108V250M280 296V340M0 200H180M228 200H280M280 130H470M280 236H360M408 236H470"
            className="stroke-foreground"
            strokeWidth="6"
            strokeLinecap="square"
            fill="none"
          />
        </svg>
        {(
          [
            ["lamp-floor", 52, 54, 34, "text-sc-amber"],
            ["sofa", 140, 56, 46, ""],
            ["armchair", 226, 60, 34, ""],
            ["heater", 48, 158, 30, ""],
            ["bed-double", 92, 270, 52, ""],
            ["wardrobe", 226, 272, 36, ""],
            ["oven", 330, 52, 34, ""],
            ["refrigerator", 424, 52, 34, ""],
            ["bath", 340, 184, 38, ""],
            ["washing-machine", 426, 184, 34, ""],
            ["door", 424, 292, 36, ""],
          ] as const
        ).map(([name, x, y, size, ink]) => (
          <span
            key={name}
            style={{ left: x + 4, top: y + 4 }}
            className={cn(
              "absolute -translate-1/2",
              ink || "text-foreground/65"
            )}
          >
            {i(name, size, undefined, !!ink)}
          </span>
        ))}
        {(
          [
            ["Living room", 88, 158],
            ["Bedroom", 136, 316],
            ["Kitchen", 350, 102],
            ["Hall", 300, 316],
          ] as const
        ).map(([room, x, y]) => (
          <span
            key={room}
            style={{ left: x, top: y }}
            className="absolute -translate-y-1/2 text-xs text-muted-foreground"
          >
            {room}
          </span>
        ))}
      </div>
      <Panel className="absolute top-1/2 right-7 w-52 -translate-y-1/2 p-4 @max-xl:top-auto @max-xl:right-4 @max-xl:bottom-4 @max-xl:left-4 @max-xl:w-auto @max-xl:translate-y-0">
        <Caption>Living room</Caption>
        <span className="mt-2 block text-4xl font-semibold tracking-tight">
          21.5°
        </span>
        <div className="mt-4 space-y-4 text-[13px]">
          {(
            [
              ["lamp-floor", "Lamp", 60, "bg-sc-amber"],
              ["heater", "Heater", 35, "bg-sc-red"],
              ["curtains-open", "Curtains", 80, "bg-foreground"],
            ] as const
          ).map(([icon, label, value, ink], k) => (
            <div key={icon} className={k === 2 ? "@max-xl:hidden" : undefined}>
              <span className="flex items-center gap-2">
                {i(icon, 18)} <span className="flex-1">{label}</span>
                <span className="text-xs text-muted-foreground">{value}%</span>
              </span>
              <span className="mt-2.5 flex">
                <Level value={value} className={ink} />
              </span>
            </div>
          ))}
        </div>
      </Panel>
    </>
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
        "flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-lg font-medium",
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
      <Panel className="absolute top-9 left-1/2 w-120 max-w-[calc(100%-2rem)] -translate-x-1/2 p-2">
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
      <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col gap-2.5">
        <div className="flex gap-2.5">
          <Key>{i("escape", 24)}</Key>
          {["Q", "W", "E", "R", "T", "Y"].map((letter) => (
            <Key key={letter}>{letter}</Key>
          ))}
          <Key className="w-24">{i("delete-forward", 24)}</Key>
        </div>
        <div className="flex gap-2.5">
          <Key className="w-24">{i("alt", 24)}</Key>
          <Key>{i("option", 24)}</Key>
          <Key down className="w-20">
            {i("command", 24)}
          </Key>
          <Key down className="flex-1">
            {i("space", 24)}
          </Key>
          <Key className="w-20">{i("command", 24)}</Key>
          <Key>{i("option", 24)}</Key>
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
