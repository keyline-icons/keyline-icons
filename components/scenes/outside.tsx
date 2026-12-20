import {
  Glass,
  Backdrop,
  Board,
  Caption,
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

/* Built around a town on a river. */
const maps: Scene = {
  alt: "A town map with a river, a park and six places marked, and a card for the castle",
  draw: (i) => (
    <>
      <Backdrop className="bg-foreground/7">
        <path
          d="M40 -20C120 60 40 150 120 210S300 250 270 340 330 470 400 520H560C460 440 420 420 410 330S270 190 220 140 250 40 190 -20z"
          className="fill-sc-blue/35"
        />
        <path
          d="M470 60h190q16 0 16 16v96q0 16-16 16H510q-40 0-40-40z"
          className="fill-sc-green/25"
        />
        <path
          d="M520 60q20 60 90 70t66 60"
          className="stroke-background"
          strokeWidth="5"
          strokeDasharray="2 9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-20 90H110M170 100L300 60 440 40H800M-20 300L130 280 244 240 420 214 800 220M420 214V520M440 40L420 214M600 220L640 520M-20 420L290 440M400 400L800 380M700 -20V220M520 220L540 390M60 430L40 520M160 290L180 430"
          className="stroke-background"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
      </Backdrop>
      <Board>
        {(
          [
            ["castle", 420, 214, "bg-sc-red", 1],
            ["fountain", 586, 120, "bg-sc-green", 0],
            ["bridge", 178, 262, "bg-sc-blue", 0],
            ["church", 338, 110, "bg-sc-violet", 0],
            ["ferris-wheel", 560, 310, "bg-sc-amber", 0],
            ["parking", 470, 330, "bg-sc-blue", 0],
          ] as const
        ).map(([icon, x, y, fill, big]) => (
          <span
            key={icon}
            style={{ left: x, top: y }}
            className={cn(
              "absolute flex -translate-1/2 items-center justify-center rounded-full text-white shadow-md ring-2 ring-white dark:text-black dark:ring-black/60",
              big ? "size-14" : "size-9",
              fill
            )}
          >
            {i(icon, big ? 30 : 19)}
          </span>
        ))}
      </Board>
      <Panel className="absolute bottom-5 left-5 w-66 p-3.5 @max-xl:right-4 @max-xl:left-4 @max-xl:w-auto">
        <Two title="Turva castle" sub="Open until six, 12 minutes on foot" />
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            ["route", "Route"],
            ["map-pin-heart", "Saved"],
            ["signpost", "Tours"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-15 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium",
                k ? "bg-muted" : "bg-foreground text-background"
              )}
            >
              {i(icon!, 20)} {label}
            </span>
          ))}
        </div>
      </Panel>
      <div className="absolute top-5 right-5 flex flex-col gap-1.5">
        {["compass", "locate-fixed", "map"].map((name) => (
          <Panel
            key={name}
            className="flex size-10 items-center justify-center rounded-xl"
          >
            {i(name, 20)}
          </Panel>
        ))}
      </div>
    </>
  ),
}

/* Built around a plant that needs water. */
const nature: Scene = {
  alt: "A plant care app: a monstera that needs water, and how the other plants are doing",
  draw: (i) => (
    <Middle className="gap-4">
      <Panel className="w-74 p-2">
        <div className="relative h-88 overflow-hidden rounded-xl">
          <Photo name="monstera" className="absolute inset-0" />
          <span className="absolute top-3 left-3 flex h-7 items-center gap-1.5 rounded-lg bg-[#2f7f9e] px-2 text-xs font-medium text-white">
            {i("droplet", 15, undefined, true)} Thirsty
          </span>
        </div>
        <div className="flex items-center gap-3 px-2 pt-3 pb-2">
          <Two title="Monstera" sub="Last watered 9 days ago" />
          <Press solid className="h-9">
            {i("droplets", 17)} Water
          </Press>
        </div>
      </Panel>
      <div className="w-72 @max-xl:hidden">
        <div className="flex items-center gap-4 rounded-2xl bg-background p-4">
          <Ring value={0.28} size={76} width={8} className="text-sc-blue">
            {i("droplet-half", 26, "text-sc-blue")}
          </Ring>
          <Two
            title="Soil is at 28%"
            sub="It likes 45 or more"
            className="leading-snug"
          />
        </div>
        <div className="mt-2.5 rounded-2xl bg-background p-2">
          {(
            [
              ["plant-pot", "Basil", 72, "bg-sc-green"],
              ["flower", "Lavender", 54, "bg-sc-violet"],
              ["tree-palm", "Areca palm", 61, "bg-sc-green"],
              ["sprout", "Chilli seeds", 38, "bg-sc-amber"],
            ] as const
          ).map(([icon, name, level, fill]) => (
            <span
              key={icon}
              className="flex h-12 items-center gap-3 px-2 text-[13px]"
            >
              {i(icon, 22)}
              <span className="flex-1 font-medium">{name}</span>
              <span className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                <span
                  className={cn("block h-full rounded-full", fill)}
                  style={{ width: `${level}%` }}
                />
              </span>
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex gap-2.5">
          {[
            ["leaf", "14 plants"],
            ["recycle", "Compost"],
          ].map(([icon, label]) => (
            <span
              key={icon}
              className="flex h-12 flex-1 items-center gap-2.5 rounded-2xl bg-background px-3.5 text-[13px] font-medium"
            >
              {i(icon!, 19, "text-sc-green")} {label}
            </span>
          ))}
        </div>
      </div>
    </Middle>
  ),
}

/** Copernicus on the near side, as a share of the moon's box: 9.6 N, 20.1 W. */
const CRATER = [0.5 - 0.3388 / 2, 0.5 - 0.1668 / 2] as const
/** The loupe's width as a share of the moon's, and how much it enlarges. */
const LOUPE = 0.34
const ZOOM = 1.6
const part = (v: number) => `${(v * 100).toFixed(2)}%`

/* Built around the moon, and the crater under the glass. */
const science: Scene = {
  alt: "A telescope's view of the full moon, with a round glass enlarging the crater Copernicus",
  draw: (i) => (
    <div className="absolute inset-0 bg-black text-white">
      <div className="absolute top-1/2 left-[38%] size-140 -translate-1/2 @max-xl:top-[36%] @max-xl:left-[58%] @max-xl:size-100">
        <Photo name="moon" className="rounded-full" />
        <div
          style={{
            left: part(CRATER[0]),
            top: part(CRATER[1]),
            width: part(LOUPE),
          }}
          className="absolute aspect-square -translate-1/2 overflow-hidden rounded-full shadow-[0_20px_50px_rgb(0_0_0/0.6)]"
        >
          <span
            style={{
              width: part(ZOOM / LOUPE),
              left: part(0.5 - (CRATER[0] * ZOOM) / LOUPE),
              top: part(0.5 - (CRATER[1] * ZOOM) / LOUPE),
            }}
            className="absolute aspect-square brightness-115"
          >
            <Photo name="moon" />
          </span>
          <span className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.35),inset_2px_3px_2px_rgb(255_255_255/0.85),inset_-2px_-3px_2px_rgb(255_255_255/0.45),inset_0_0_26px_rgb(255_255_255/0.4)]" />
        </div>
        <span
          style={{ left: part(CRATER[0]), top: part(CRATER[1] + LOUPE / 2) }}
          className="absolute -translate-x-1/2 translate-y-3"
        >
          <Glass className="rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap">
            Copernicus, 93 km
          </Glass>
        </span>
      </div>
      <Glass
        bend={["scope.svg", 248, 281]}
        className="absolute top-7 right-7 w-62 rounded-[2rem] p-5 @max-xl:hidden"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-white text-black">
          {i("telescope", 25)}
        </span>
        <p className="mt-4 text-3xl font-semibold tracking-tight">Full moon</p>
        <div className="mt-4 space-y-3 text-sm">
          {[
            ["Distance", "356,700 km"],
            ["Lit", "99%"],
            ["Rises", "15:05"],
          ].map(([label, value]) => (
            <span key={label} className="flex justify-between">
              <span className="text-white/70">{label}</span>
              <span className="font-medium tabular-nums">{value}</span>
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3">
          {i("binoculars", 21)}
          <span className="relative h-1.5 flex-1 rounded-full bg-white/25">
            <span className="block h-full w-3/5 rounded-full bg-white" />
            <span className="absolute top-1/2 left-3/5 h-5 w-7 -translate-1/2 rounded-full bg-white shadow-md" />
          </span>
          {i("microscope", 21)}
        </div>
      </Glass>
      <Glass className="absolute right-7 bottom-7 flex w-62 justify-between rounded-full p-2 @max-xl:inset-x-4 @max-xl:bottom-4 @max-xl:w-auto">
        {["planet", "atom", "magnet", "dna", "flask-conical"].map((name, k) => (
          <span
            key={name}
            className={cn(
              "flex size-11 items-center justify-center rounded-full",
              !k && "bg-white text-black"
            )}
          >
            {i(name, 23)}
          </span>
        ))}
      </Glass>
    </div>
  ),
}

/** A point on the 24-hour dial. Midnight is at the top. */
const hour = (h: number, r: number) => {
  const a = (h / 24) * 2 * Math.PI - Math.PI / 2
  return `${(170 + r * Math.cos(a)).toFixed(1)} ${(170 + r * Math.sin(a)).toFixed(1)}`
}
const span = (from: number, to: number, r: number) =>
  `M${hour(from, r)}A${r} ${r} 0 ${(to - from + 24) % 24 > 12 ? 1 : 0} 1 ${hour(to, r)}`

/* Built around the whole day as one circle. */
const time: Scene = {
  alt: "A day drawn as a 24-hour dial with sleep, work and a swim, and the alarms beside it",
  draw: (i) => (
    <Middle className="gap-5">
      <Panel className="relative size-96 shrink-0 rounded-full @max-xl:size-76">
        <svg
          viewBox="0 0 340 340"
          className="absolute inset-0 size-full"
          fill="none"
          aria-hidden="true"
        >
          {[false, true].map((whole) => (
            <path
              key={String(whole)}
              d={range(96)
                .filter((k) => whole === (k % 4 === 0))
                .map(
                  (k) =>
                    `M${hour(k / 4, 152)}L${hour(k / 4, whole ? 142 : 147)}`
                )
                .join("")}
              className={
                whole ? "stroke-foreground/60" : "stroke-foreground/20"
              }
              strokeWidth="1.5"
            />
          ))}
          <circle
            cx="170"
            cy="170"
            r="104"
            className="stroke-muted"
            strokeWidth="22"
          />
          <g strokeWidth="22" strokeLinecap="round">
            <path d={span(22.5, 6.75, 104)} className="stroke-sc-violet" />
            <path d={span(9, 12.5, 104)} className="stroke-sc-blue" />
            <path d={span(13.5, 17, 104)} className="stroke-sc-blue" />
            <path d={span(18.2, 19.4, 104)} className="stroke-sc-green" />
          </g>
          <path
            d={`M${hour(14.33, 82)}L${hour(14.33, 126)}`}
            className="stroke-foreground"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g
            fill="currentColor"
            textAnchor="middle"
            className="font-mono text-[12px] text-muted-foreground"
          >
            <text x="170" y="46">
              0
            </text>
            <text x="301" y="174">
              6
            </text>
            <text x="170" y="304">
              12
            </text>
            <text x="38" y="174">
              18
            </text>
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-semibold tracking-tighter tabular-nums">
            14:20
          </span>
          <span className="mt-1 text-[13px] text-muted-foreground">
            Sunday, 20 December
          </span>
        </div>
      </Panel>
      <div className="w-64 space-y-2 @max-xl:hidden">
        <Caption className="pb-1">Next</Caption>
        {(
          [
            ["timer", "Bread", "13 min left", "text-sc-amber"],
            ["calendar-clock", "Call with Otto", "15:00", "text-sc-blue"],
            ["hourglass", "Swim", "In 4 hours", "text-sc-green"],
            ["clock-z", "Wind down", "22:30", "text-sc-violet"],
            ["alarm-clock", "Wake up", "06:45", "text-sc-red"],
          ] as const
        ).map(([icon, title, sub, ink]) => (
          <span
            key={icon}
            className="flex items-center gap-3 rounded-xl bg-background p-2.5 pr-4"
          >
            <Tile className={ink}>{i(icon, 20)}</Tile>
            <span className="flex-1 text-sm font-medium">{title}</span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {sub}
            </span>
          </span>
        ))}
      </div>
    </Middle>
  ),
}

/* Built around a board that gets read from across a hall. */
const transport: Scene = {
  alt: "A departure board with trains, a bus, a tram, a ferry and a flight",
  draw: (i) => (
    <Middle>
      <div className="w-full max-w-164 overflow-hidden rounded-2xl bg-[#15171c] text-white shadow-[0_14px_36px_rgb(20_20_22/0.2)] dark:ring-1 dark:ring-white/10">
        <div className="flex items-center justify-between px-5 pt-4 pb-3">
          <span className="text-lg font-semibold tracking-tight">
            Departures
          </span>
          <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-sm text-[#f0b463]">
            17:52
          </span>
        </div>
        {(
          [
            [
              "train-front",
              "17:58",
              "Tampere",
              "Track 4",
              "Boarding",
              "#7cc79a",
            ],
            ["tram-front", "18:01", "Market Square", "Stop B", "On time", ""],
            ["bus-front", "18:05", "Airport", "Bay 12", "On time", ""],
            [
              "ship",
              "18:15",
              "Outer islands",
              "Pier 2",
              "15 min late",
              "#f0b463",
            ],
            ["plane-takeoff", "19:40", "Lisbon", "Gate 21", "On time", ""],
            ["car-taxi", "Now", "Taxis", "East door", "3 waiting", ""],
          ] as const
        ).map(([icon, when, where, from, state, ink], k) => (
          <div
            key={icon}
            className={cn(
              "flex h-14 items-center gap-4 px-5",
              k % 2 ? "" : "bg-white/5"
            )}
          >
            {i(icon, 26, "shrink-0")}
            <span className="flex w-26 gap-0.5 font-mono text-[15px] @max-xl:hidden">
              {when.split("").map((letter, n) => (
                <span
                  key={n}
                  className={cn(
                    "flex h-8 items-center justify-center rounded-sm",
                    letter === ":" ? "w-2" : "w-5.5 bg-black text-[#f0b463]"
                  )}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="min-w-0 flex-1 text-lg font-medium tracking-tight whitespace-nowrap @max-xl:text-base">
              {where}
            </span>
            <span className="w-20 text-[13px] text-white/60 @max-xl:hidden">
              {from}
            </span>
            <span
              style={ink ? { color: ink } : undefined}
              className="w-22 text-right text-[13px] font-medium"
            >
              {state}
            </span>
          </div>
        ))}
      </div>
    </Middle>
  ),
}

/** Low, high and the sky, Sunday first. The scale runs from 8 to 26. */
const WEEK = [
  ["Today", "cloud-sun", 12, 21],
  ["Mon", "sun", 13, 24],
  ["Tue", "cloud-sun-rain", 14, 22],
  ["Wed", "cloud-lightning-rain", 11, 17],
  ["Thu", "clouds", 10, 19],
] as const

/* Built around the sky itself. */
const weather: Scene = {
  alt: "A weather app over a lake under summer clouds: 21 degrees now and the next five days",
  draw: (i) => (
    <div className="absolute inset-0 text-white">
      <Photo
        name="lake"
        className="absolute inset-0 object-top @max-xl:object-[30%_0%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#0b2f5c]/45 via-transparent to-black/35" />
      <div className="absolute top-9 left-10 @max-xl:top-6 @max-xl:left-6">
        <span className="flex items-center gap-2 text-[15px] font-medium">
          {i("cloud-sun", 21)} Sun and cloud
        </span>
        <span className="mt-1 block text-8xl font-semibold tracking-tighter @max-xl:text-7xl">
          21°
        </span>
        <span className="text-sm font-medium">Feels like 22 by the lake</span>
      </div>
      <div className="absolute bottom-9 left-10 grid grid-cols-2 gap-2 @max-xl:hidden">
        {[
          ["wind", "Wind", "3 m/s"],
          ["humidity", "Humidity", "48%"],
          ["sunrise", "Sunrise", "05:42"],
          ["sunset", "Sunset", "20:31"],
        ].map(([icon, label, value]) => (
          <Glass
            key={icon}
            className="flex w-36 items-center gap-3 rounded-2xl bg-black/30 p-3"
          >
            {i(icon!, 23)}
            <span className="leading-tight">
              <span className="block text-sm font-medium">{value}</span>
              <span className="text-xs text-white/70">{label}</span>
            </span>
          </Glass>
        ))}
      </div>
      <Glass className="absolute top-1/2 right-10 w-72 -translate-y-1/2 bg-black/35 p-4.5 @max-xl:top-auto @max-xl:right-4 @max-xl:bottom-4 @max-xl:left-4 @max-xl:w-auto @max-xl:translate-y-0 @max-xl:p-3">
        <Caption className="text-white/70">Five days</Caption>
        <div className="mt-2">
          {WEEK.map(([day, icon, low, high]) => (
            <span
              key={day}
              className="flex h-12 items-center gap-3 text-[13px] tabular-nums @max-xl:h-10"
            >
              <span className="w-11 font-medium">{day}</span>
              {i(icon, 23)}
              <span className="w-7 text-right text-white/70">{low}°</span>
              <span className="relative h-1.5 flex-1 rounded-full bg-white/20">
                <span
                  style={{
                    left: `${((low - 8) / 18) * 100}%`,
                    right: `${((26 - high) / 18) * 100}%`,
                  }}
                  className="absolute inset-y-0 rounded-full bg-linear-to-r from-[#8ec5e8] to-[#f3c47c]"
                />
              </span>
              <span className="w-7">{high}°</span>
            </span>
          ))}
        </div>
      </Glass>
    </div>
  ),
}

export const OUTSIDE: Record<string, Scene> = {
  Maps: maps,
  Nature: nature,
  Science: science,
  Time: time,
  Transport: transport,
  Weather: weather,
}
