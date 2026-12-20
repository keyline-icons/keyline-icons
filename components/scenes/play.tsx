import {
  Caption,
  Face,
  Middle,
  Panel,
  Press,
  Tile,
  Two,
  range,
  type Scene,
  type Tone,
} from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/* Built around the question a shared screen asks first. */
const people: Scene = {
  alt: "A television asking who is watching, with a coloured tile for each person in the house",
  draw: (i) => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#14161d] px-4 text-white">
      <p className="text-3xl font-semibold tracking-tight">
        Who&apos;s watching?
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        {(
          [
            ["person-standing", "Mara", "#f0b463"],
            ["boy", "Emil", "#7fb0e6"],
            ["girl", "Yara", "#ee8577"],
            ["baby-2-boy", "Otto", "#7cc79a"],
            ["mustache", "Grandad", "#b69be8"],
          ] as const
        ).map(([icon, name, fill], k) => (
          <span key={icon} className="flex flex-col items-center gap-3">
            <span
              style={{ background: fill }}
              className={cn(
                "flex size-28 items-center justify-center rounded-2xl text-[#14161d] @max-xl:size-20",
                k === 1 &&
                  "ring-3 ring-white ring-offset-4 ring-offset-[#14161d]"
              )}
            >
              {i(icon, 60)}
            </span>
            <span
              className={cn("text-sm", k === 1 ? "font-medium" : "opacity-65")}
            >
              {name}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-[13px]">
        {i("person-walking", 19)} Everyone walked today, 3.1 km together
      </div>
    </div>
  ),
}

/* Built around the podium. */
const sport: Scene = {
  alt: "The results of a ten kilometre race: three runners on a podium and the times behind them",
  draw: (i) => (
    <Middle>
      <Panel className="flex w-full max-w-156 overflow-hidden">
        <div className="relative flex-1 bg-sc-green/12 px-6 pt-5">
          <span className="flex items-center gap-2 text-sm font-semibold">
            {i("flag-chequered", 19)} Harbour 10K
          </span>
          <div className="mt-11 flex items-end justify-center gap-2">
            {(
              [
                ["Sol", "green", "podium-2", "2", "h-26", "bg-sc-green/55"],
                ["Ines", "amber", "podium-1", "1", "h-38", "bg-sc-green"],
                ["Emil", "red", "podium-3", "3", "h-18", "bg-sc-green/40"],
              ] as const
            ).map(([name, tone, , place, height, fill]) => (
              <span
                key={name}
                className="flex w-24 flex-col items-center @max-xl:w-18"
              >
                {place === "1" && (
                  <span className="text-sc-amber">
                    {i("crown", 30, undefined, true)}
                  </span>
                )}
                <Face name={name} tone={tone} className="size-13 text-lg" />
                <span className="mt-1.5 mb-2 text-[13px] font-medium">
                  {name}
                </span>
                <span
                  className={cn(
                    "flex w-full justify-center rounded-t-lg pt-2 text-2xl font-semibold text-white dark:text-black",
                    height,
                    fill
                  )}
                >
                  {place}
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="w-66 p-4 @max-xl:hidden">
          <Caption end="214 ran">Finish</Caption>
          <div className="mt-2.5 text-[13px]">
            {[
              ["1", "Ines Duarte", "31:08"],
              ["2", "Sol Reyes", "31:20"],
              ["3", "Emil Aro", "31:52"],
              ["4", "Yara Haddad", "32:15"],
              ["5", "Otto Brandt", "32:41"],
            ].map(([place, name, time], k) => (
              <span
                key={place}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-lg px-2",
                  k === 3 && "bg-muted font-medium"
                )}
              >
                <span className="w-3 text-muted-foreground">{place}</span>
                <span className="flex-1">{name}</span>
                <span className="font-mono text-xs">{time}</span>
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2.5 border-t pt-3.5">
            <Tile className="bg-sc-amber/18 text-sc-amber">
              {i("award", 20)}
            </Tile>
            <Two title="Best by 0:34" sub="Yara's third race" />
          </div>
          <div className="mt-3.5 grid grid-cols-4 gap-1.5">
            {["sprint", "dumbbell", "trophy", "whistle"].map((name, k) => (
              <span
                key={name}
                className={cn(
                  "flex h-10 items-center justify-center rounded-lg",
                  k ? "bg-muted" : "bg-foreground text-background"
                )}
              >
                {i(name, 20)}
              </span>
            ))}
          </div>
        </div>
      </Panel>
    </Middle>
  ),
}

const SIGNS = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
]

const spot = (angle: number, r: number) => {
  const a = ((angle - 90) * Math.PI) / 180
  return [
    +(200 + r * Math.cos(a)).toFixed(1),
    +(200 + r * Math.sin(a)).toFixed(1),
  ] as const
}

/** One twelfth of the wheel, between two radii. */
const slice = (k: number, inner: number, outer: number) => {
  const [a, b] = [k * 30 - 15, k * 30 + 15]
  const p = (angle: number, r: number) => spot(angle, r).join(" ")
  return `M${p(a, outer)}A${outer} ${outer} 0 0 1 ${p(b, outer)}L${p(b, inner)}A${inner} ${inner} 0 0 0 ${p(a, inner)}z`
}

/* Built around the wheel of the year. */
const symbols: Scene = {
  alt: "The twelve star signs in a wheel, with Sagittarius lit",
  draw: (i) => (
    <div className="absolute inset-0 flex items-center justify-center gap-10 bg-[#1a1730] text-white">
      <div className="relative size-100 shrink-0 @max-xl:scale-80">
        <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
          {SIGNS.map((sign, k) => (
            <path
              key={sign}
              d={slice(k, 112, 188)}
              fill={k === 8 ? "#b69be8" : k % 2 ? "#2a2549" : "#322c57"}
              stroke="#1a1730"
              strokeWidth="4"
            />
          ))}
          {range(72).map((k) => {
            const [x1, y1] = spot(k * 5, 96)
            const [x2, y2] = spot(k * 5, k % 6 ? 101 : 106)
            return (
              <path
                key={k}
                d={`M${x1} ${y1}L${x2} ${y2}`}
                stroke="#b69be8"
                strokeOpacity={k % 6 ? 0.35 : 0.8}
                strokeWidth="1.5"
              />
            )
          })}
        </svg>
        {SIGNS.map((sign, k) => {
          const [x, y] = spot(k * 30, 150)
          return (
            <span
              key={sign}
              style={{ left: `${x / 4}%`, top: `${y / 4}%` }}
              className={cn(
                "absolute -translate-1/2",
                k === 8 ? "text-[#1a1730]" : "text-white/85"
              )}
            >
              {i(`zodiac-${sign}`, k === 8 ? 40 : 34)}
            </span>
          )
        })}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-semibold tracking-tight">
            Sagittarius
          </span>
          <span className="mt-1 text-[13px] text-white/60">
            22 Nov to 21 Dec
          </span>
        </div>
      </div>
      <div className="w-52 space-y-2 @max-xl:hidden">
        <Caption className="text-white/55">Today</Caption>
        {[
          ["zodiac-leo", "Goes well with", "Leo"],
          ["yin-yang", "Balance", "Good"],
          ["peace", "Temper", "Even"],
        ].map(([icon, label, value]) => (
          <span
            key={icon}
            className="flex h-13 items-center gap-3 rounded-xl bg-white/8 px-3.5 text-[13px]"
          >
            {i(icon!, 22, "text-[#b69be8]")}
            <span className="flex-1">{label}</span>
            <span className="text-white/60">{value}</span>
          </span>
        ))}
      </div>
    </div>
  ),
}

/* Built around one person's pass. */
const users: Scene = {
  alt: "A visitor pass on its strap, and the people who are in the building",
  draw: (i) => (
    <Middle className="gap-12">
      <div className="relative w-60 shrink-0 pt-16">
        <span className="absolute -top-20 left-1/2 h-38 w-7 -translate-x-1/2 bg-sc-red" />
        <span className="absolute top-14 left-1/2 z-10 h-6 w-10 -translate-x-1/2 rounded-md bg-foreground/75" />
        <Panel className="overflow-hidden">
          <div className="flex h-34 flex-col items-center justify-end bg-sc-red/15 pb-0">
            <Face
              name="Ines"
              tone="red"
              className="size-22 translate-y-9 text-3xl ring-4 ring-background"
            />
          </div>
          <div className="px-5 pt-12 pb-5 text-center">
            <p className="text-xl font-semibold tracking-tight">Ines Duarte</p>
            <p className="text-[13px] text-muted-foreground">Printmaker</p>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-muted px-3.5 py-2.5">
              <span className="text-left leading-tight">
                <span className="block font-mono text-xs">K 0482</span>
                <span className="text-xs text-muted-foreground">
                  All floors
                </span>
              </span>
              {i("fingerprint-pattern", 30)}
            </div>
          </div>
        </Panel>
      </div>
      <div className="w-72 @max-xl:hidden">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            {i("users", 19)} In the building
          </span>
          <Press solid>{i("user-plus", 16)} Invite</Press>
        </div>
        <div className="mt-3.5 space-y-1.5">
          {(
            [
              [
                "Otto Brandt",
                "Runs the studio",
                "blue",
                "user-star",
                "text-sc-amber",
              ],
              ["Sol Reyes", "Framing", "green", "user-check", "text-sc-green"],
              [
                "Yara Haddad",
                "Until Friday",
                "violet",
                "user-search",
                "text-sc-blue",
              ],
              [
                "Emil Aro",
                "Pass has run out",
                "red",
                "user-lock",
                "text-sc-red",
              ],
            ] as [string, string, Tone, string, string][]
          ).map(([name, sub, tone, icon, ink]) => (
            <span
              key={name}
              className="flex items-center gap-2.5 rounded-xl bg-background p-2 pr-3.5"
            >
              <Face name={name} tone={tone} />
              <Two title={name} sub={sub} />
              {i(icon, 21, ink)}
            </span>
          ))}
        </div>
        <div className="mt-3.5 flex items-center gap-2.5 px-2 text-[13px] text-muted-foreground">
          {i("scan-face", 19)} Look at the door to come in
        </div>
      </div>
    </Middle>
  ),
}

export const PLAY: Record<string, Scene> = {
  People: people,
  Sport: sport,
  Symbols: symbols,
  Users: users,
}
