import {
  Backdrop,
  Caption,
  Face,
  Middle,
  Panel,
  Photo,
  Press,
  Ring,
  Tile,
  Two,
  curve,
  range,
  type Scene,
} from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* Built around a photo somebody has just posted. */
const actions: Scene = {
  alt: "A photo post with likes, views and stars, and a warning that another photo failed",
  draw: (i) => (
    <Middle className="@max-xl:items-start @max-xl:pt-6">
      <div className="relative">
        <Panel className="w-80 p-2">
          <div className="relative h-56 overflow-hidden rounded-xl">
            <Photo name="loch" />
            <span className="absolute top-2.5 left-2.5 flex h-7 items-center gap-1.5 rounded-lg bg-background/90 px-2 text-xs font-medium">
              {i("lock", 14)} Friends
            </span>
            <span className="absolute top-2.5 right-2.5 flex size-7 items-center justify-center rounded-lg bg-background/90">
              {i("more-horizontal", 16)}
            </span>
          </div>
          <div className="flex items-center gap-2.5 px-1.5 pt-3">
            <Face name="Ines" tone="amber" />
            <Two
              title={
                <>Ines Duarte {i("badge-check", 16, "text-sc-blue", true)}</>
              }
              sub="Loch Bà, 16:10"
            />
            <Press>Follow</Press>
          </div>
          <div className="flex items-center gap-4 px-2 pt-3.5 pb-2 text-[13px] font-medium tabular-nums">
            <span className="flex items-center gap-1.5">
              {i("heart", 20, "text-sc-red", true)} 1,284
            </span>
            <span className="flex items-center gap-1.5">
              {i("eye", 20)} 9.4k
            </span>
            <span className="flex items-center gap-1.5">
              {i("star", 20)} 36
            </span>
            <span className="ml-auto">{i("download", 20)}</span>
          </div>
        </Panel>
        <Panel className="absolute top-8 -left-19 flex flex-col gap-1 p-1.5 @max-xl:hidden">
          {["zap", "lightbulb", "flame", "flag"].map((name, k) => (
            <span
              key={name}
              className={cn(
                "flex size-10 items-center justify-center rounded-xl text-muted-foreground",
                !k && "bg-muted text-foreground"
              )}
            >
              {i(name, 20, undefined, !k)}
            </span>
          ))}
        </Panel>
        <Panel className="absolute top-36 -right-44 flex w-68 items-center gap-2.5 p-2.5 @max-xl:top-auto @max-xl:right-auto @max-xl:-bottom-12 @max-xl:left-6">
          <Tile className="bg-sc-amber/15 text-sc-amber">
            {i("triangle-alert", 20)}
          </Tile>
          <Two title="One photo failed" sub="Too large to send" />
          <span className="pr-1 text-muted-foreground">{i("x", 16)}</span>
        </Panel>
      </div>
    </Middle>
  ),
}

/* Built around an answer that is still being written. */
const ai: Scene = {
  alt: "An assistant planning three days in Porto, with the second day in progress",
  draw: (i) => (
    <Middle>
      <div className="w-full max-w-136">
        <p className="ml-auto w-fit rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-sm text-background">
          Three days in Porto, mostly on foot
        </p>
        <div className="mt-4 flex gap-3">
          <Tile className="rounded-full bg-sc-violet/15 text-sc-violet">
            {i("orb-wave", 20)}
          </Tile>
          <div className="min-w-0 flex-1">
            <ul className="space-y-2 pt-2 text-[13px]">
              {[
                ["bookmark-sparkles", "Read your 14 saved places", "2s"],
                ["cloud-sparkles", "Checked the weather", "1s"],
                ["map-pin-sparkles", "Joining them into walks", "now"],
              ].map(([icon, label, time], k) => (
                <li
                  key={icon}
                  className={cn(
                    "flex items-center gap-2",
                    k < 2 && "text-muted-foreground"
                  )}
                >
                  {i(icon!, 16, k === 2 ? "text-sc-violet" : undefined)}
                  <span className="flex-1">{label}</span>
                  <span className="font-mono text-[11px]">{time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Day 1", "Ribeira", "6.2 km"],
                ["Day 2", "Foz", "8.0 km"],
                ["Day 3", "", ""],
              ].map(([day, place, walk], k) => (
                <div
                  key={day}
                  className={cn(
                    "h-21 rounded-xl p-3 text-[13px]",
                    k === 2
                      ? "border border-dashed border-foreground/20 text-muted-foreground"
                      : "bg-background"
                  )}
                >
                  <span className="block font-mono text-[10.5px] text-muted-foreground">
                    {day}
                  </span>
                  <span className="mt-1.5 block font-medium">{place}</span>
                  <span className="block text-xs text-muted-foreground">
                    {walk}
                  </span>
                  {k === 1 && (
                    <span className="mt-1 block h-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full w-3/5 rounded-full bg-sc-violet" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <Panel className="mt-6 p-2.5">
          <p className="px-1.5 pt-1 pb-5 text-sm">
            Make day two slower, with a swim
            <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />
          </p>
          <div className="flex items-center gap-1.5">
            <Tile className="size-8 rounded-lg">{i("image-sparkles", 17)}</Tile>
            <Tile className="size-8 rounded-lg">{i("pen-sparkles", 17)}</Tile>
            <Tile className="size-8 rounded-lg">{i("mic-sparkles", 17)}</Tile>
            <span className="ml-auto flex items-center gap-1.5 px-2 text-[13px] text-muted-foreground">
              {i("bot", 17)} Quick
            </span>
            <Press solid className="size-8 px-0">
              {i("arrow-up", 17)}
            </Press>
          </div>
        </Panel>
      </div>
    </Middle>
  ),
}

/* Built around the water: five flat depths, and who lives in each. */
const animals: Scene = {
  alt: "A field log of the harbour, with each animal drawn at the depth it was seen",
  draw: (i) => (
    <>
      <Backdrop>
        <rect width="768" height="480" fill="#e4eef3" />
        <rect y="104" width="768" height="376" fill="#9cc7df" />
        <rect y="200" width="768" height="280" fill="#5e9ec8" />
        <rect y="296" width="768" height="184" fill="#33709f" />
        <rect y="392" width="768" height="88" fill="#1c456b" />
        <path
          d={`M0 104${range(16)
            .map((k) => `q12 ${k % 2 ? 5 : -5} 24 0t24 0`)
            .join("")}V112H0Z`}
          fill="#9cc7df"
        />
      </Backdrop>
      {(
        [
          ["0 m", 104],
          ["20", 200],
          ["80", 296],
          ["200", 392],
        ] as const
      ).map(([depth, top]) => (
        <span
          key={depth}
          style={{ top: top + 8 }}
          className="absolute left-4 font-mono text-[11px] text-white/85"
        >
          {depth}
        </span>
      ))}
      {(
        [
          ["bird", "Tern", 44, "left-[22%] top-6 text-[#1c456b]"],
          [
            "shark-fin",
            "Porbeagle",
            48,
            "left-[62%] top-[70px] text-[#33709f]",
          ],
          ["fish", "Herring", 44, "left-[16%] top-[126px] text-white"],
          ["jellyfish", "Moon jelly", 52, "left-[64%] top-[206px] text-white"],
          ["octopus", "Octopus", 56, "left-[14%] top-[308px] text-white"],
          ["whale", "Minke whale", 96, "left-[38%] top-[306px] text-white"],
        ] as const
      ).map(([icon, name, size, place]) => (
        <span
          key={icon}
          className={cn("absolute flex flex-col items-center gap-1", place)}
        >
          {i(icon, size)}
          <span className="text-xs font-medium whitespace-nowrap">{name}</span>
        </span>
      ))}
      <Panel className="absolute right-5 bottom-5 w-56 p-3 @max-xl:hidden">
        <div className="flex items-center gap-2.5">
          <Tile>{i("paw-print", 20)}</Tile>
          <Two title="Harbour log" sub="6 of 9 seen" />
        </div>
        <div className="mt-2.5 flex gap-1">
          {range(9).map((k) => (
            <span
              key={k}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                k < 6 ? "bg-sc-blue" : "bg-muted"
              )}
            />
          ))}
        </div>
      </Panel>
    </>
  ),
}

/* Built around the road ahead. The set has no "turn right" arrow and does have
   `merge` and `split`, so this is a motorway. */
const arrows: Scene = {
  alt: "Driving directions: merge onto the E18 in 250 metres, with the lanes to use",
  draw: (i) => (
    <>
      <Backdrop className="bg-foreground/7">
        <path
          d="M620 520C560 380 500 300 490 180S540 20 560 -40M60 520C150 380 470 420 486 190"
          className="stroke-background"
          strokeWidth="74"
          fill="none"
        />
        <path
          d="M620 520C560 380 500 300 490 180S540 20 560 -40"
          className="stroke-foreground/20"
          strokeWidth="2"
          strokeDasharray="16 14"
          fill="none"
        />
        <path
          d="M60 520C150 380 470 420 476 190C476 90 526 20 546 -40"
          className="stroke-sc-blue"
          strokeWidth="11"
          fill="none"
        />
        <circle
          cx="262"
          cy="394"
          r="16"
          className="fill-sc-blue stroke-background"
          strokeWidth="5"
        />
        <path
          d="M262 386l6 14-6-3.5-6 3.5z"
          transform="rotate(66 262 394)"
          className="fill-background"
        />
      </Backdrop>
      <div className="absolute top-5 left-1/2 w-104 max-w-[calc(100%-2rem)] -translate-x-1/2">
        <Panel className="bg-foreground p-3 text-background dark:bg-foreground">
          <div className="flex items-center gap-4">
            <span className="pl-1">{i("merge", 56)}</span>
            <span className="leading-none">
              <span className="text-4xl font-semibold tracking-tight">
                250 m
              </span>
              <span className="mt-1.5 block text-sm opacity-70">
                Onto the E18 for Turku
              </span>
            </span>
          </div>
        </Panel>
        <Panel className="mx-auto mt-2 flex w-fit gap-1 p-1.5">
          {["arrow-up-left", "arrow-up", "arrow-up-right"].map((name, k) => (
            <span
              key={name}
              className={cn(
                "flex h-9 w-12 items-center justify-center rounded-lg",
                k === 2
                  ? "bg-sc-blue/15 text-sc-blue"
                  : "text-muted-foreground/60"
              )}
            >
              {i(name, 22)}
            </span>
          ))}
        </Panel>
      </div>
      <Panel className="absolute right-5 bottom-5 w-64 p-2 @max-xl:right-4 @max-xl:left-4 @max-xl:w-auto">
        {[
          ["split", "Keep right at Lohja", "58 km"],
          ["arrow-up", "Straight on", "96 km"],
          ["arrow-down-right", "Exit for the harbour", "161 km"],
        ].map(([icon, label, far]) => (
          <div
            key={icon}
            className="flex h-9 items-center gap-3 px-2 text-[13px]"
          >
            {i(icon!, 19)}
            <span className="flex-1">{label}</span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {far}
            </span>
          </div>
        ))}
        <div className="mt-1.5 flex items-center justify-between border-t px-2 pt-2.5 pb-1 text-[13px]">
          <span className="font-semibold text-sc-green">1 h 48 min</span>
          <span className="text-muted-foreground">165 km, there at 11:20</span>
        </div>
      </Panel>
      <div className="absolute bottom-5 left-5 flex flex-col gap-1.5 @max-xl:hidden">
        {["refresh-cw", "move", "arrow-right-left"].map((name) => (
          <Panel
            key={name}
            className="flex size-10 items-center justify-center rounded-xl"
          >
            {i(name, 19)}
          </Panel>
        ))}
      </div>
    </>
  ),
}

/* Built around a painting on the easel. */
const art: Scene = {
  alt: "A painting app with a brush half way across a sunset, its tools and its colours",
  draw: (i) => (
    <>
      <Middle className="@max-xl:pb-24">
        <div className="relative h-74 w-100 max-w-full shadow-[0_14px_36px_rgb(20_20_22/0.14)]">
          <svg
            viewBox="0 0 400 296"
            preserveAspectRatio="xMidYMid slice"
            className="size-full"
            aria-hidden="true"
          >
            <rect width="400" height="296" fill="#f3d9a8" />
            <circle cx="268" cy="104" r="42" fill="#fbf1da" />
            <path d="M0 150q60-44 130-14t130-6 140-18v184H0z" fill="#e3a765" />
            <path d="M0 196q80-38 170-8t230-26v134H0z" fill="#c8694a" />
            <path d="M0 236q110-34 220-6t180-14v80H0z" fill="#7d4763" />
            <path d="M0 268q120-22 400-10v38H0z" fill="#47345a" />
            <path
              d="M44 92q42-32 84-12t92-16"
              fill="none"
              stroke="#d4584a"
              strokeWidth="15"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute top-[26px] left-[54%] text-[#1b1b1d]">
            {i("brush", 34)}
          </span>
          {[
            "-top-1 -left-1",
            "-top-1 -right-1",
            "-bottom-1 -left-1",
            "-right-1 -bottom-1",
          ].map((place) => (
            <span
              key={place}
              className={cn(
                "absolute size-2 border border-sc-blue bg-white",
                place
              )}
            />
          ))}
          <span className="absolute inset-0 ring-1 ring-sc-blue" />
        </div>
      </Middle>
      <Panel className="absolute top-1/2 left-5 flex -translate-y-1/2 flex-col gap-1 p-1.5 @max-xl:top-auto @max-xl:bottom-5 @max-xl:left-1/2 @max-xl:-translate-x-1/2 @max-xl:translate-y-0 @max-xl:flex-row">
        {[
          "brush",
          "paint-bucket",
          "pipette",
          "lasso",
          "wand",
          "spline",
          "blur",
        ].map((name, k) => (
          <span
            key={name}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg",
              !k && "bg-foreground text-background"
            )}
          >
            {i(name, 19)}
          </span>
        ))}
      </Panel>
      <Panel className="absolute top-1/2 right-5 w-34 -translate-y-1/2 p-3 @max-xl:hidden">
        <Caption end={i("swatch-book", 15)}>Dusk</Caption>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {[
            "#fbf1da",
            "#f3d9a8",
            "#e3a765",
            "#d4584a",
            "#c8694a",
            "#7d4763",
            "#47345a",
            "#1b1b1d",
          ].map((fill, k) => (
            <span
              key={fill}
              style={{ background: fill }}
              className={cn(
                "size-6 rounded-full",
                k === 3
                  ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                  : "ring-1 ring-black/10"
              )}
            />
          ))}
        </div>
        <div className="mt-4 space-y-3.5 text-muted-foreground">
          {(
            [
              ["line-weight", "w-3/5"],
              ["gradient-linear", "w-4/5"],
            ] as const
          ).map(([name, width]) => (
            <span key={name} className="flex items-center gap-2.5">
              {i(name, 16)}
              <span className="h-1 flex-1 rounded-full bg-muted">
                <span
                  className={cn(
                    "relative block h-full rounded-full bg-foreground",
                    width
                  )}
                >
                  <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full bg-background ring-1 ring-foreground/25" />
                </span>
              </span>
            </span>
          ))}
        </div>
      </Panel>
    </>
  ),
}

const TAKINGS = [38, 46, 41, 58, 52, 70, 64, 82, 74, 96, 88, 112]
const takings = TAKINGS.map(
  (v, k) => [(k * 396) / 11, 150 - v * 1.2] as [number, number]
)

/* Built around one line going up. */
const charts: Scene = {
  alt: "A sales dashboard: a rising line, a funnel and a gauge",
  draw: (i) => (
    <Middle>
      <Panel className="w-full max-w-156 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Caption className="justify-start">Sales this year</Caption>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-4xl font-semibold tracking-tight tabular-nums">
                €48,210
              </span>
              <span className="flex items-center gap-1 text-[13px] font-medium text-sc-green">
                {i("trending-up", 17)} 12%
              </span>
            </div>
          </div>
          <div className="flex gap-0.5 rounded-xl bg-muted p-1 @max-xl:hidden">
            {["chart-line", "chart-column", "chart-pie", "chart-scatter"].map(
              (name, k) => (
                <span
                  key={name}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg",
                    k ? "text-muted-foreground" : "bg-background"
                  )}
                >
                  {i(name, 18)}
                </span>
              )
            )}
          </div>
        </div>
        <div className="mt-5 flex gap-5">
          <div className="min-w-0 flex-1">
            <svg
              viewBox="0 0 396 160"
              className="h-auto w-full overflow-visible"
              aria-hidden="true"
            >
              {[30, 70, 110, 150].map((y) => (
                <line
                  key={y}
                  x2="396"
                  y1={y}
                  y2={y}
                  className="stroke-foreground/8"
                />
              ))}
              <path
                d={`${curve(takings)}V160H0Z`}
                className="fill-sc-blue/12"
              />
              <path
                d={curve(takings)}
                className="stroke-sc-blue"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <circle
                cx="324"
                cy={takings[9]![1]}
                r="5"
                className="fill-sc-blue stroke-background"
                strokeWidth="2.5"
              />
            </svg>
            <div className="mt-2 flex justify-between font-mono text-[10.5px] text-muted-foreground">
              {["Jan", "Apr", "Jul", "Oct", "Dec"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
          <div className="flex w-32 flex-col items-center justify-center rounded-xl bg-muted @max-xl:hidden">
            <Ring value={0.72} size={84} width={8} className="text-sc-amber">
              {i("gauge", 26)}
            </Ring>
            <span className="mt-2 text-sm font-semibold">72%</span>
            <span className="text-xs text-muted-foreground">of target</span>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            ["chart-funnel", "6.4%", "bought"],
            ["activity", "312", "here now"],
            ["signal", "99.9%", "online"],
          ].map(([icon, value, label]) => (
            <div
              key={icon}
              className="flex items-center gap-2.5 rounded-xl p-2.5 ring-1 ring-foreground/8"
            >
              <span className="@max-xl:hidden">{i(icon!, 20)}</span>
              <Two title={value} sub={label} />
            </div>
          ))}
        </div>
      </Panel>
    </Middle>
  ),
}

/* Built around a month: every way through it is a chevron. */
const chevrons: Scene = {
  alt: "A date picker, a time zone list and the pages of a table",
  draw: (i) => (
    <Middle className="gap-4">
      <Panel className="w-78 p-4">
        <div className="flex items-center text-muted-foreground">
          {i("chevrons-left", 18)}
          <span className="ml-2">{i("chevron-left", 18)}</span>
          <span className="flex-1 text-center text-sm font-semibold text-foreground">
            December 2026
          </span>
          <span className="mr-2">{i("chevron-right", 18)}</span>
          {i("chevrons-right", 18)}
        </div>
        <div className="mt-4 grid grid-cols-7 text-center text-[13px] tabular-nums">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, k) => (
            <span
              key={k}
              className="pb-2 font-mono text-[10.5px] text-muted-foreground"
            >
              {d}
            </span>
          ))}
          {range(35).map((k) => {
            const day = k < 1 ? 30 : k > 31 ? k - 31 : k
            const out = k < 1 || k > 31
            const from = k === 15
            const to = k === 18
            return (
              <span
                key={k}
                className={cn(
                  "my-0.5 flex h-8 items-center justify-center",
                  out && "text-muted-foreground/50",
                  k > 15 && k < 18 && "bg-muted",
                  from && "rounded-l-lg bg-muted",
                  to && "rounded-r-lg bg-muted"
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center",
                    (from || to) &&
                      "rounded-lg bg-foreground font-medium text-background"
                  )}
                >
                  {day}
                </span>
              </span>
            )
          })}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-[13px]">
          <span>Tue 15 to Fri 18</span>
          <span className="text-muted-foreground">3 nights</span>
        </div>
      </Panel>
      <div className="flex w-60 flex-col gap-3 @max-xl:hidden">
        <div className="flex h-10 items-center justify-between rounded-xl bg-background px-3 text-[13px]">
          <span>Helsinki</span>
          {i("chevrons-up-down", 16, "text-muted-foreground")}
        </div>
        <div className="rounded-xl bg-background p-1.5 text-[13px]">
          {(
            [
              ["caret-down", "Europe", 0],
              ["", "Lisbon", 1],
              ["", "Helsinki", 1],
              ["caret-right", "Asia", 0],
              ["caret-right", "Africa", 0],
            ] as const
          ).map(([icon, label, inset]) => (
            <div
              key={label}
              className={cn(
                "flex h-8 items-center gap-2 rounded-lg px-2",
                inset && "pl-8",
                label === "Helsinki" && "bg-muted font-medium"
              )}
            >
              {icon && i(icon, 16, "text-muted-foreground")}
              <span className="flex-1">{label}</span>
              {label === "Helsinki" && i("check", 15)}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl bg-background p-1.5 text-[13px] tabular-nums">
          <span className="flex size-8 items-center justify-center text-muted-foreground">
            {i("chevron-left-to-line", 17)}
          </span>
          {["4", "5", "6"].map((n, k) => (
            <span
              key={n}
              className={cn(
                "flex size-8 items-center justify-center rounded-lg",
                k === 1 && "bg-muted font-medium"
              )}
            >
              {n}
            </span>
          ))}
          <span className="flex size-8 items-center justify-center">
            {i("chevron-right-to-line", 17)}
          </span>
        </div>
      </div>
    </Middle>
  ),
}

export const EVERYDAY: Record<string, Scene> = {
  Actions: actions,
  AI: ai,
  Animals: animals,
  Arrows: arrows,
  Art: art,
  Charts: charts,
  "Chevrons & Carets": chevrons,
}
