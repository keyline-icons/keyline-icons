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
  range,
  type Scene,
} from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* Built around a pile of alerts, the newest on top and in full. A warning, a
   lock and a sign-in are what these icons are for (Zafar, 20 Dec 2026). */
const actions: Scene = {
  alt: "A pile of alerts: photos that did not upload in front, a new sign-in, a lock and a like behind it",
  draw: (i) => (
    <Middle>
      <div className="flex w-full max-w-108 flex-col items-center">
        {(
          [
            ["heart", "Ines liked your photo", "2 h", "bg-sc-red", 70, 10],
            ["key", "A door code changed", "1 h", "bg-sc-violet", 78, 35],
            [
              "lock-clock",
              "The studio locked itself",
              "26 min",
              "bg-sc-blue",
              86,
              65,
            ],
            [
              "shield-check",
              "Sign-in from Turku approved",
              "9 min",
              "bg-sc-green",
              94,
              100,
            ],
          ] as const
        ).map(([icon, title, ago, fill, width, near]) => (
          <div
            key={icon}
            style={{
              width: `${width}%`,
              background: `color-mix(in oklab, var(--background) ${near}%, var(--muted))`,
            }}
            className="-mb-4 flex h-18 items-start gap-3 rounded-2xl px-3 pt-2.5 shadow-[0_0_0_1px_rgb(20_20_22/0.05)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.08)]"
          >
            <Tile className={cn("size-9 text-background", fill)}>
              {i(icon, 20)}
            </Tile>
            <span className="min-w-0 flex-1 truncate pt-2 text-sm font-medium">
              {title}
            </span>
            <span className="pt-2.5 text-xs text-muted-foreground @max-xl:hidden">
              {ago}
            </span>
          </div>
        ))}
        <Panel className="w-full p-4">
          <div className="flex items-start gap-3.5">
            <Tile className="size-13 rounded-2xl bg-sc-amber text-background">
              {i("triangle-alert", 30)}
            </Tile>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-lg leading-tight font-semibold tracking-tight">
                3 photos did not upload
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Each one is over 48 MB
              </p>
            </div>
            <span className="text-muted-foreground">{i("x", 18)}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <Press solid className="h-10 flex-1 rounded-xl">
              {i("upload", 17)} Send smaller copies
            </Press>
            <Press className="h-10 rounded-xl">
              {i("ban", 17)} <span className="@max-xl:hidden">Skip them</span>
            </Press>
          </div>
        </Panel>
      </div>
    </Middle>
  ),
}

/* Built around one photo, half as it was taken and half as it was asked for. */
const ai: Scene = {
  alt: "A photo of a loch, grey on the left and relit at dusk on the right, over the prompt that did it",
  draw: (i) => (
    <>
      <Photo name="loch" className="absolute inset-0" />
      <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <div className="h-full w-[200%] brightness-105 contrast-[0.82] hue-rotate-15 saturate-[0.22]">
          <Photo name="loch" />
        </div>
      </div>
      <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white" />
      <span className="absolute top-[34%] left-1/2 flex size-12 -translate-1/2 items-center justify-center rounded-full bg-white text-[#1b1b1d] shadow-[0_6px_20px_rgb(0_0_0/0.25)]">
        {i("chevrons-left-right", 22, "", true)}
      </span>
      <span className="absolute top-5 left-5 flex h-8 items-center rounded-lg bg-black/55 px-3 text-[13px] font-medium text-white">
        As taken
      </span>
      <span className="absolute top-5 right-5 flex h-8 items-center gap-1.5 rounded-lg bg-white px-3 text-[13px] font-medium text-[#1b1b1d]">
        {i("sparkles", 16)} At dusk
      </span>
      <div className="absolute bottom-5 left-1/2 w-124 max-w-[calc(100%-2rem)] -translate-x-1/2">
        <div className="mb-2.5 flex justify-center gap-2">
          {(
            [
              ["cloud-sparkles", "Clear the sky", ""],
              ["moon-sparkles", "Make it night", ""],
              ["expand-sparkles", "Show more lake", "@max-xl:hidden"],
            ] as const
          ).map(([icon, label, hide]) => (
            <span
              key={icon}
              className={cn(
                "flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-[13px] font-medium whitespace-nowrap text-[#1b1b1d]",
                hide
              )}
            >
              {i(icon, 17)} {label}
            </span>
          ))}
        </div>
        <Panel className="p-3">
          <p className="px-1.5 pt-1.5 text-[17px] font-medium tracking-tight">
            Same lake, an hour before dark
            <span className="ml-0.5 inline-block h-5 w-px translate-y-1 bg-foreground" />
          </p>
          <div className="mt-5 flex items-center gap-1.5">
            {[
              "image-sparkles",
              "palette-sparkles",
              "eraser-sparkles",
              "mic-sparkles",
            ].map((name) => (
              <Tile key={name}>{i(name, 19)}</Tile>
            ))}
            <span className="ml-auto flex items-center gap-1.5 px-2 text-[13px] text-muted-foreground @max-xl:hidden">
              {i("bot", 18)} Quick
            </span>
            <Press solid className="size-9 rounded-xl px-0 @max-xl:ml-auto">
              {i("arrow-up", 19)}
            </Press>
          </div>
        </Panel>
      </div>
    </>
  ),
}

/* A pairs game, part way through. A name is a pair that has been found, "up" is
   the card just turned and the rest lie face down. */
const CARDS = [
  ["whale", "bg-[#3f7fc6]"],
  ["down", ""],
  ["bee", "bg-[#e0a12c]"],
  ["pig", "bg-[#e58aa0]"],
  ["jellyfish", "bg-[#7d5cc6]"],
  ["bee", "bg-[#e0a12c]"],
  ["up", ""],
  ["whale", "bg-[#3f7fc6]"],
  ["pig", "bg-[#e58aa0]"],
  ["down", ""],
  ["jellyfish", "bg-[#7d5cc6]"],
  ["down", ""],
] as const

/* Built around twelve cards on a table. */
const animals: Scene = {
  alt: "A pairs game: a whale, a bee, a pig and a jellyfish found, an octopus just turned over",
  draw: (i) => (
    <Middle className="flex-col gap-4">
      <div className="flex w-full max-w-116 items-center justify-between">
        <span>
          <span className="block text-xl leading-tight font-semibold tracking-tight">
            Find the octopus
          </span>
          <span className="block text-[13px] text-muted-foreground">
            4 of 6 pairs found
          </span>
        </span>
        <span className="flex gap-1.5">
          {(
            [
              ["Sol", "green", 3],
              ["Ines", "amber", 1],
            ] as const
          ).map(([name, tone, won], k) => (
            <span
              key={name}
              className={cn(
                "flex items-center gap-2 rounded-full p-1 pr-3 text-sm font-semibold tabular-nums",
                k ? "pr-0" : "bg-background"
              )}
            >
              <Face name={name} tone={tone} className="size-8 text-[13px]" />
              {won}
            </span>
          ))}
        </span>
      </div>
      <div className="grid w-full max-w-116 grid-cols-4 gap-2.5 @max-xl:grid-cols-3 @max-xl:gap-2">
        {CARDS.map(([animal, fill], k) => (
          <span
            key={k}
            className={cn(
              "flex h-27 items-center justify-center rounded-2xl @max-xl:h-21",
              animal === "up"
                ? "-rotate-6 bg-background text-sc-red shadow-[0_14px_30px_rgb(20_20_22/0.18)] dark:ring-1 dark:ring-white/15"
                : animal === "down"
                  ? "bg-foreground text-background/30"
                  : cn("text-white", fill)
            )}
          >
            {animal === "up"
              ? i("octopus", 64)
              : animal === "down"
                ? i("paw-print", 36)
                : i(animal, 56)}
          </span>
        ))}
      </div>
    </Middle>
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
          d="M620 520C560 380 500 300 490 180S540 20 560 -40M60 520C150 380 500 420 490 180S540 20 560 -40"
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
          d="M60 520C150 380 490 420 480 180S530 20 550 -40"
          className="stroke-sc-blue"
          strokeWidth="11"
          fill="none"
        />
        {/* Two points worked out from the curve above, each with the angle the
            line has there. On a phone the directions cover the first, so the
            marker drives on to the second. The arrow turns about the middle
            of its three points, 1.6 below the middle of its box. */}
        {(
          [
            ["translate(307.5 387.5)", 68.5, "@max-xl:hidden"],
            ["translate(473.1 244.1)", 16, "@xl:hidden"],
          ] as const
        ).map(([at, turn, when]) => (
          <g key={at} transform={at} className={when}>
            <circle
              r="19"
              className="fill-sc-blue stroke-background"
              strokeWidth="5"
            />
            <g transform={`rotate(${turn}) scale(0.92) translate(-12 -13.6)`}>
              {i("navigation", 24, "text-background", true)}
            </g>
          </g>
        ))}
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
            {/* In the painting's own units, so the bristles stay on the end of
                the stroke at every width. */}
            <g transform="translate(220 64) translate(-13.5 -41)">
              {i("brush", 56, "text-[#1b1b1d]")}
            </g>
          </svg>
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

/* They add up to the figure over them. December is 20 days old. */
const TAKINGS = [
  ["J", 2140],
  ["F", 2610],
  ["M", 3020],
  ["A", 2760],
  ["M", 3480],
  ["J", 4150],
  ["J", 3690],
  ["A", 4420],
  ["S", 4960],
  ["O", 5380],
  ["N", 6740],
  ["D", 4860],
] as const

/* Built around the best month of the year. */
const charts: Scene = {
  alt: "Sales for the year as twelve bars, with November the tallest and December still filling up",
  draw: (i) => (
    <Middle className="flex-col gap-2.5">
      <Panel className="w-full max-w-140 p-5 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="block text-[44px] leading-none font-semibold tracking-tighter tabular-nums">
              €48,210
            </span>
            <span className="mt-2.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <span className="flex items-center gap-1 font-medium text-sc-green">
                {i("trending-up", 17)} 12%
              </span>
              more than last year
            </span>
          </div>
          <div className="flex gap-0.5 rounded-xl bg-muted p-1 @max-xl:hidden">
            {["chart-column", "chart-line", "chart-area", "chart-scatter"].map(
              (name, k) => (
                <span
                  key={name}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-lg",
                    k ? "text-muted-foreground" : "bg-background"
                  )}
                >
                  {i(name, 20)}
                </span>
              )
            )}
          </div>
        </div>
        <div className="mt-4 flex h-46 items-end gap-2 @max-xl:gap-1">
          {TAKINGS.map(([month, taken], k) => {
            const best = k === 10
            return (
              <span key={k} className="flex flex-1 flex-col items-center">
                <span
                  style={{ height: Math.round(taken / 46) }}
                  className={cn(
                    "relative w-full rounded-lg @max-xl:rounded-md",
                    best ? "bg-sc-blue" : "bg-sc-blue/25"
                  )}
                >
                  {best && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg bg-foreground px-2.5 py-1.5 text-[13px] font-semibold text-background tabular-nums">
                      €6,740
                      <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-foreground" />
                    </span>
                  )}
                  {k === 11 && (
                    <span className="absolute inset-x-0 -top-10 h-9 rounded-lg border border-dashed border-sc-blue/60 @max-xl:rounded-md" />
                  )}
                </span>
                <span
                  className={cn(
                    "mt-2 font-mono text-[11px]",
                    best ? "font-semibold" : "text-muted-foreground"
                  )}
                >
                  {month}
                </span>
              </span>
            )
          })}
        </div>
      </Panel>
      <div className="grid w-full max-w-140 grid-cols-2 gap-2.5 @max-xl:grid-cols-1">
        <div className="flex items-center gap-3 rounded-2xl bg-background p-3">
          <Tile className="size-10 bg-sc-amber text-background">
            {i("chart-pie", 22)}
          </Tile>
          <Two title="Bags are 41%" sub="€19,766 of it" />
          <Ring value={0.41} size={36} width={7} className="text-sc-amber" />
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-background p-3 @max-xl:hidden">
          <Tile className="size-10 bg-sc-violet text-background">
            {i("chart-funnel", 22)}
          </Tile>
          <Two title="6 in 100 buy" sub="5 in 100 last month" />
          <span className="pr-1 text-sc-green">
            {i("chart-line-increasing", 22)}
          </span>
        </div>
      </div>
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
