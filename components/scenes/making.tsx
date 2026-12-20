import {
  Backdrop,
  Board,
  Caption,
  Dots,
  Face,
  Level,
  Middle,
  Panel,
  Photo,
  Press,
  curve,
  range,
  type DrawIcon,
  type Scene,
} from "@/components/scenes/kit"
import { cn } from "@/lib/utils"

/**
 * An upright or flat row of tools, one of them picked.
 *
 * Called, not rendered: the stage sends only the icons a screen asks for while
 * it is being drawn, and a component would ask after that.
 */
const rail = (
  i: DrawIcon,
  names: readonly string[],
  picked: number,
  className?: string
) => (
  <Panel className={cn("flex gap-1 p-1.5", className)}>
    {names.map((name, k) => (
      <span
        key={name}
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg",
          k === picked && "bg-foreground text-background"
        )}
      >
        {i(name, 20)}
      </span>
    ))}
  </Panel>
)

/** The four corners of a selection. */
function Corners() {
  return [
    "-top-1 -left-1",
    "-top-1 -right-1",
    "-bottom-1 -left-1",
    "-right-1 -bottom-1",
  ].map((place) => (
    <span
      key={place}
      className={cn(
        "absolute size-2 rounded-xs border border-sc-blue bg-white",
        place
      )}
    />
  ))
}

/* Built around a poster snapping to its guides. */
const layout: Scene = {
  alt: "A layout tool: a poster made of blocks snapping to guides, with the alignment panel",
  draw: (i) => (
    <>
      <Middle className="justify-start pl-24 @max-xl:items-start @max-xl:justify-center @max-xl:pt-8 @max-xl:pl-4">
        <div className="relative h-96 w-84 bg-background shadow-sm @max-xl:h-64 @max-xl:w-56">
          <div className="absolute inset-[6%] grid grid-cols-4 grid-rows-6 gap-[3%]">
            <span className="col-span-4 row-span-2 rounded-md bg-sc-blue" />
            <span className="col-span-2 row-span-3 rounded-md bg-sc-amber" />
            <span className="relative col-span-2 row-span-2 rounded-md bg-sc-red ring-2 ring-sc-blue ring-offset-2 ring-offset-background">
              <Corners />
            </span>
            <span className="col-span-2 rounded-md bg-foreground/12" />
            <span className="col-span-4 rounded-md bg-sc-green" />
          </div>
          <span className="absolute inset-y-[-8%] left-1/2 w-px -translate-x-1/2 bg-sc-red" />
          <span className="absolute inset-x-[-8%] top-[34.9%] h-px -translate-y-1/2 bg-sc-red" />
          <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-md bg-sc-blue px-1.5 py-0.5 font-mono text-[10.5px] text-white dark:text-black">
            336 x 384
          </span>
        </div>
      </Middle>
      {rail(
        i,
        ["blocks", "crop", "layers", "layout-bento", "grid-3x3", "group"],
        3,
        "absolute top-1/2 left-5 -translate-y-1/2 flex-col @max-xl:hidden"
      )}
      <Panel className="absolute top-1/2 right-5 w-62 -translate-y-1/2 p-4 @max-xl:top-auto @max-xl:right-4 @max-xl:bottom-4 @max-xl:left-4 @max-xl:w-auto @max-xl:translate-y-0">
        <Caption>Align</Caption>
        <div className="mt-2.5 grid grid-cols-6 rounded-lg bg-muted py-1">
          {[
            "align-start-vertical",
            "align-center-vertical",
            "align-end-vertical",
            "align-start-horizontal",
            "align-center-horizontal",
            "align-end-horizontal",
          ].map((name, k) => (
            <span
              key={name}
              className={cn(
                "flex h-7 items-center justify-center",
                k === 1 ? "text-sc-blue" : ""
              )}
            >
              {i(name, 18)}
            </span>
          ))}
        </div>
        <div className="@max-xl:hidden">
          <Caption className="mt-5">Grid</Caption>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {["layout-columns", "grid-squares", "grid-masonry", "table"].map(
              (name, k) => (
                <span
                  key={name}
                  className={cn(
                    "flex h-11 items-center justify-center rounded-lg",
                    k === 2
                      ? "bg-sc-blue/12 text-sc-blue ring-1 ring-sc-blue"
                      : "bg-muted"
                  )}
                >
                  {i(name, 20)}
                </span>
              )
            )}
          </div>
          <Caption className="mt-5">Space</Caption>
          <div className="mt-2.5 space-y-2 text-[13px]">
            {[
              ["align-horizontal-space-between", "Columns", "12"],
              ["align-vertical-space-between", "Rows", "12"],
              ["fullscreen", "Margin", "20"],
            ].map(([icon, label, value]) => (
              <span key={icon} className="flex items-center gap-2.5">
                {i(icon!, 18)}
                <span className="flex-1">{label}</span>
                <span className="w-12 rounded-md bg-muted py-1 text-center font-mono text-xs">
                  {value}
                </span>
              </span>
            ))}
          </div>
        </div>
      </Panel>
    </>
  ),
}

/* Built around the row being pulled aside. */
const mail: Scene = {
  alt: "An inbox with one message pulled aside to snooze it or mark it read",
  draw: (i) => (
    <Middle>
      <Panel className="flex w-full max-w-152 overflow-hidden">
        <div className="flex w-16 shrink-0 flex-col items-center gap-1.5 border-r py-4 @max-xl:hidden">
          <span className="mb-2 flex size-10 items-center justify-center rounded-xl bg-foreground text-background">
            {i("mail-plus", 20)}
          </span>
          {["inbox", "send", "mail-open", "message", "bell"].map((name, k) => (
            <span
              key={name}
              className={cn(
                "relative flex size-10 items-center justify-center rounded-xl",
                k ? "text-muted-foreground" : "bg-muted"
              )}
            >
              {i(name, 20, undefined, !k)}
              {k === 3 && (
                <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-sc-red ring-2 ring-background" />
              )}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 px-4 pt-4 pb-3">
            <span className="text-lg font-semibold tracking-tight">Inbox</span>
            <span className="text-[13px] text-muted-foreground">2 unread</span>
          </div>
          {(
            [
              [
                "Ines Duarte",
                "The corner stall is ours",
                "They said yes this morning",
                "9:20",
                "amber",
                1,
              ],
              [
                "Otto Brandt",
                "Studio lease",
                "Signed, sending it back now",
                "8:47",
                "blue",
                0,
              ],
              [
                "Sol Reyes",
                "Photos from Friday",
                "Forty-one, and six are good",
                "Fri",
                "green",
                1,
              ],
              [
                "Yara Haddad",
                "Swim on Sunday?",
                "The water is nine degrees",
                "Fri",
                "violet",
                0,
              ],
              [
                "Emil Aro",
                "Print proofs",
                "The blue came out right",
                "Thu",
                "red",
                0,
              ],
            ] as const
          ).map(([name, title, line, when, tone, fresh], k) => (
            <div key={name} className="relative h-16 overflow-hidden border-t">
              {k === 1 && (
                <div className="absolute inset-y-0 right-0 flex text-white dark:text-black">
                  <span className="flex w-18 flex-col items-center justify-center gap-1 bg-sc-violet text-[11px] font-medium">
                    {i("bell-z", 20)} Snooze
                  </span>
                  <span className="flex w-18 flex-col items-center justify-center gap-1 bg-sc-green text-[11px] font-medium">
                    {i("mail-check", 20)} Done
                  </span>
                </div>
              )}
              <div
                className={cn(
                  "relative flex h-full items-center gap-3 bg-background px-4",
                  k === 1 && "-translate-x-36"
                )}
              >
                <Face name={name} tone={tone} />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="flex items-center gap-1.5 text-[13px] font-medium">
                    {name}
                    {!!fresh && (
                      <span className="size-2 rounded-full bg-sc-blue" />
                    )}
                  </span>
                  <span className="block truncate text-[13px] text-muted-foreground">
                    <span className="text-foreground">{title}</span> {line}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">{when}</span>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </Middle>
  ),
}

const wave = range(41).map(
  (k) => [k * 8, 60 - Math.sin(k / 3.2) * 40] as [number, number]
)

/* Built around one sum, written in the icons themselves. */
const math: Scene = {
  alt: "A calculator working out the square root of 144 divided by pi, with a sine curve beside it",
  draw: (i) => (
    <Middle className="gap-4">
      <Panel className="w-78 p-3">
        <div className="px-2 pt-2 pb-4 text-right">
          <span className="flex items-center justify-end gap-1 text-lg text-muted-foreground">
            {i("radical", 21)} 144 {i("divide", 17, "mx-1")} {i("pi", 20)}
          </span>
          <span className="mt-1 flex items-center justify-end gap-2 text-5xl font-semibold tracking-tight tabular-nums">
            {i("equal-approximately", 28, "text-sc-amber")} 3.8197
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 text-lg font-medium">
          {(
            [
              "parenthesis-left",
              "parenthesis-right",
              "radical",
              "pi",
              "divide",
              "sigma",
              "7",
              "8",
              "9",
              "asterisk",
              "function",
              "4",
              "5",
              "6",
              "minus",
              "angle",
              "1",
              "2",
              "3",
              "plus",
              "infinity",
              "0",
              ".",
              "plus-forward-slash-minus",
              "equal",
            ] as const
          ).map((key, k) => {
            const last = k === 24
            const side = k % 5 === 4
            return (
              <span
                key={key}
                className={cn(
                  "flex h-12 items-center justify-center rounded-xl",
                  last
                    ? "bg-foreground text-background"
                    : side
                      ? "bg-sc-amber/18 text-sc-amber"
                      : key.length === 1
                        ? "bg-muted"
                        : "text-muted-foreground ring-1 ring-foreground/8"
                )}
              >
                {key.length === 1 ? key : i(key, 20)}
              </span>
            )
          })}
        </div>
      </Panel>
      <div className="w-64 @max-xl:hidden">
        <div className="rounded-2xl bg-background p-4">
          <span className="flex items-center gap-1 text-sm font-medium">
            {i("function", 18, "text-sc-blue")}
            {i("parenthesis-left", 16)} x {i("parenthesis-right", 16)}
            {i("equal", 16, "mx-1")} sin x
          </span>
          <svg
            viewBox="0 0 320 120"
            className="mt-3 h-auto w-full"
            fill="none"
            aria-hidden="true"
          >
            {range(9).map((k) => (
              <path
                key={k}
                d={`M${k * 40} 0V120`}
                className="stroke-foreground/8"
              />
            ))}
            {[20, 60, 100].map((y) => (
              <path
                key={y}
                d={`M0 ${y}H320`}
                className={
                  y === 60 ? "stroke-foreground/30" : "stroke-foreground/8"
                }
              />
            ))}
            <path
              d={curve(wave)}
              className="stroke-sc-blue"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle
              cx={wave[5]![0]}
              cy={wave[5]![1]}
              r="6"
              className="fill-sc-blue"
            />
          </svg>
        </div>
        <div className="mt-3 space-y-1.5 text-[13px]">
          {[
            ["sigma", "1 to 100", "5,050"],
            ["radius", "Circle of 4 cm", "50.27 cm²"],
            ["tally-5", "Days counted", "5"],
          ].map(([icon, label, value]) => (
            <span
              key={icon}
              className="flex h-11 items-center gap-2.5 rounded-xl bg-background px-3.5"
            >
              {i(icon!, 19)}
              <span className="flex-1">{label}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {value}
              </span>
            </span>
          ))}
        </div>
      </div>
    </Middle>
  ),
}

/** A made-up sound wave: loud in the middle of each phrase. */
const LOUD = range(64).map((k) =>
  Math.round(
    10 +
      34 *
        Math.abs(Math.sin(k / 5.1)) *
        (0.55 + 0.45 * Math.abs(Math.sin(k * 1.9)))
  )
)

/* Built around the sound wave. */
const media: Scene = {
  alt: "A music player part way through a song, with its sound wave and the songs after it",
  draw: (i) => (
    <Middle>
      <Panel className="w-full max-w-152 overflow-hidden">
        <div className="flex gap-5 p-5 pb-4">
          <svg
            viewBox="0 0 160 160"
            className="size-40 shrink-0 rounded-xl @max-xl:size-24"
            aria-hidden="true"
          >
            <rect width="160" height="160" fill="#1c3f5f" />
            <circle cx="104" cy="58" r="34" fill="#f0b463" />
            {[
              ["#2d6488", 78],
              ["#4b8bab", 98],
              ["#86b9c9", 118],
              ["#d5e6e6", 138],
            ].map(([fill, y]) => (
              <path
                key={y}
                d={`M0 ${y}q20-12 40 0t40 0 40 0 40 0V160H0z`}
                fill={fill as string}
              />
            ))}
          </svg>
          <div className="min-w-0 flex-1 pt-1">
            <Caption className="justify-start">Now playing</Caption>
            <p className="mt-2 text-2xl leading-tight font-semibold tracking-tight">
              Low tide
            </p>
            <p className="text-[13px] text-muted-foreground">
              Saltmarsh, Night ferry
            </p>
            <div className="mt-6 flex items-center gap-4 text-muted-foreground @max-xl:hidden">
              {["airplay", "captions", "mic", "headphones"].map((name) => (
                <span key={name}>{i(name, 20)}</span>
              ))}
              <span className="ml-auto flex w-30 items-center gap-2.5">
                {i("volume", 20)} <Level value={64} />
              </span>
            </div>
          </div>
        </div>
        <div className="flex h-13 items-center gap-[3px] px-5">
          {LOUD.map((height, k) => (
            <span
              key={k}
              style={{ height }}
              className={cn(
                "flex-1 rounded-full",
                k < 26 ? "bg-sc-amber" : "bg-foreground/14",
                k % 2 && "@max-xl:hidden"
              )}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between px-5 font-mono text-[11px] text-muted-foreground">
          <span>1:34</span>
          <span>3:52</span>
        </div>
        <div className="flex items-center justify-center gap-7 py-3">
          {i("shuffle", 20, "text-sc-amber")}
          {i("skip-back", 24, undefined, true)}
          <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
            {i("pause", 26, undefined, true)}
          </span>
          {i("skip-forward", 24, undefined, true)}
          {i("repeat", 20, "text-muted-foreground")}
        </div>
        <div className="mt-1 grid grid-cols-2 gap-px border-t bg-border @max-xl:hidden">
          {[
            ["music-note", "Gull weather", "4:10"],
            ["guitar", "Ropes and bells", "2:58"],
          ].map(([icon, title, length]) => (
            <span
              key={icon}
              className="flex h-14 items-center gap-3 bg-background px-5 text-[13px]"
            >
              {i(icon!, 20)}
              <span className="flex-1 font-medium">{title}</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {length}
              </span>
            </span>
          ))}
        </div>
      </Panel>
    </Middle>
  ),
}

/* Built around other people's cursors. */
const pointers: Scene = {
  alt: "A poster being edited by three people at once, each with their own cursor",
  draw: (i) => (
    <>
      <Dots />
      <Board>
        <div className="absolute top-12 left-1/2 h-92 w-70 -translate-x-1/2 overflow-hidden bg-[#1f2a54] text-[#f6e7c6] shadow-[0_14px_36px_rgb(20_20_22/0.16)]">
          <svg
            viewBox="0 0 280 368"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <circle cx="196" cy="104" r="54" fill="#f0b463" />
            <path d="M0 250h280v118H0z" fill="#d4584a" />
            {range(7).map((k) => (
              <path
                key={k}
                d={`M${k * 40} 250h40v22a20 20 0 0 1-40 0z`}
                fill={k % 2 ? "#f6e7c6" : "#b8443a"}
              />
            ))}
          </svg>
          <p className="absolute top-40 left-6 text-4xl leading-none font-semibold tracking-tight">
            Night
            <br />
            market
          </p>
          <p className="absolute bottom-6 left-6 text-sm font-medium">
            Friday, from six
          </p>
        </div>
        <span className="absolute top-[196px] left-[262px] h-[88px] w-[132px] ring-2 ring-sc-green" />
        {(
          [
            ["mouse-pointer", "Ines", 396, 282, "text-sc-green", "bg-sc-green"],
            ["hand-closed", "Otto", 448, 156, "text-sc-blue", "bg-sc-blue"],
            ["cursor", "Sol", 452, 366, "text-sc-violet", "bg-sc-violet"],
          ] as const
        ).map(([icon, name, x, y, ink, tag]) => (
          <span
            key={icon}
            style={{ left: x, top: y }}
            className="absolute flex flex-col items-start"
          >
            <span className={ink}>{i(icon, 32, undefined, true)}</span>
            <span
              className={cn(
                "ml-6 rounded-full rounded-tl-sm px-2.5 py-1 text-xs font-medium text-white dark:text-black",
                tag
              )}
            >
              {name}
            </span>
          </span>
        ))}
      </Board>
      {rail(
        i,
        [
          "cursor",
          "cursor-text",
          "hand-open",
          "cursor-dashed-panel",
          "hand-pointer",
          "cursor-click",
        ],
        0,
        "absolute top-1/2 left-5 -translate-y-1/2 flex-col @max-xl:hidden"
      )}
      <Panel className="absolute top-1/2 right-5 w-42 -translate-y-1/2 p-3 @max-xl:hidden">
        <Caption>Here now</Caption>
        <div className="mt-3 space-y-3 text-[13px]">
          {(
            [
              ["Ines", "green", "cursor-click"],
              ["Otto", "blue", "hand-closed"],
              ["Sol", "violet", "cursor-off"],
            ] as const
          ).map(([name, tone, icon]) => (
            <span key={name} className="flex items-center gap-2">
              <Face name={name} tone={tone} className="size-7 text-xs" />
              <span className="flex-1 font-medium">{name}</span>
              {i(icon, 17, "text-muted-foreground")}
            </span>
          ))}
        </div>
      </Panel>
    </>
  ),
}

/* Built around a mark being cut out of three circles and a square. */
const shapes: Scene = {
  alt: "A logo being built by joining and cutting simple shapes",
  draw: (i) => (
    <>
      <Dots />
      <Middle className="@max-xl:pb-20">
        <div className="relative">
          <svg
            viewBox="0 0 280 280"
            className="size-70 @max-xl:size-56"
            aria-hidden="true"
          >
            <path d="M0 0h140v140H0z" className="fill-sc-blue" />
            <path d="M140 140V0a140 140 0 0 1 0 140" fill="none" />
            <path
              d="M140 140a140 140 0 0 1 140-140v140z"
              className="fill-sc-amber"
            />
            <path
              d="M0 140h140v140A140 140 0 0 1 0 140"
              className="fill-sc-red"
            />
            <circle cx="210" cy="210" r="70" className="fill-sc-green" />
            <circle cx="70" cy="70" r="38" className="fill-muted" />
            <g
              fill="none"
              className="stroke-sc-blue"
              strokeDasharray="4 4"
              strokeWidth="1.5"
            >
              <circle cx="280" cy="140" r="139" />
              <circle cx="140" cy="140" r="139" />
            </g>
          </svg>
          <span className="absolute inset-0 ring-1 ring-sc-blue" />
          <Corners />
        </div>
      </Middle>
      {rail(
        i,
        [
          "square",
          "circle",
          "triangle",
          "hexagon",
          "pentagon",
          "blob",
          "spiral",
        ],
        1,
        "absolute top-1/2 left-5 -translate-y-1/2 flex-col @max-xl:hidden"
      )}
      <Panel className="absolute top-1/2 right-5 w-48 -translate-y-1/2 space-y-0.5 p-1.5 text-[13px] @max-xl:top-auto @max-xl:right-1/2 @max-xl:bottom-5 @max-xl:flex @max-xl:w-auto @max-xl:translate-x-1/2 @max-xl:translate-y-0 @max-xl:space-y-0">
        {[
          ["squares-unite", "Join"],
          ["squares-subtract", "Cut out"],
          ["squares-intersect", "Keep the overlap"],
          ["squares-exclude", "Drop the overlap"],
          ["squares-divide", "Split"],
        ].map(([icon, label], k) => (
          <span
            key={icon}
            className={cn(
              "flex h-10 items-center gap-2.5 rounded-lg px-2.5",
              k === 1 && "bg-foreground text-background"
            )}
          >
            {i(icon!, 20)}
            <span className="@max-xl:hidden">{label}</span>
          </span>
        ))}
      </Panel>
    </>
  ),
}

/* Built around the notes on the board. */
const stationery: Scene = {
  alt: "A board of coloured notes, some pinned and some taped, with pens under it",
  draw: (i) => (
    <>
      <div className="absolute inset-0 bg-[#e9dcc6] dark:bg-[#3a3228]" />
      <Board>
        {(
          [
            [
              "pin",
              "#f7d774",
              112,
              62,
              176,
              150,
              "Call the printer",
              "Ask for the heavier paper",
            ],
            [
              "tape",
              "#f2b5a7",
              308,
              44,
              176,
              168,
              "Stall",
              "Two tables, one lamp, the long cloth",
            ],
            ["pin", "#aed3ea", 504, 74, 152, 138, "Keys", "Otto has the spare"],
            [
              "tape",
              "#bfe0c2",
              112,
              240,
              140,
              130,
              "Bread",
              "Friday, before nine",
            ],
            [
              "pin",
              "#ffffff",
              272,
              240,
              244,
              130,
              "Opening day",
              "Set up at two, doors at six. Ines does the till until eight.",
            ],
            [
              "tape",
              "#d6c6ee",
              536,
              240,
              120,
              130,
              "Lamp",
              "40 watts, screw fit",
            ],
          ] as const
        ).map(([icon, fill, x, y, w, h, title, text], k) => (
          <div
            key={title}
            style={{ left: x, top: y, width: w, height: h, background: fill }}
            className={cn(
              "absolute rounded-xs p-4 pt-7 text-[#26221c] shadow-[0_6px_14px_rgb(60_40_10/0.18)]",
              // A phone shows the middle of the board, so the two notes that
              // fit there whole, and none cut through a word.
              k !== 1 && k !== 4 && "@max-xl:hidden"
            )}
          >
            {icon === "pin" ? (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[#c23f33]">
                {i("pin", 30, undefined, true)}
              </span>
            ) : (
              <span className="absolute -top-3 left-1/2 h-6 w-18 -translate-x-1/2 bg-white/55 shadow-[0_1px_2px_rgb(60_40_10/0.15)]" />
            )}
            <span className="block text-[15px] font-semibold">{title}</span>
            <span className="mt-1 block text-[13px] leading-snug">{text}</span>
          </div>
        ))}
      </Board>
      {rail(
        i,
        [
          "notebook-pen",
          "highlighter",
          "eraser",
          "sticky-note",
          "sticker",
          "stamp",
          "tape",
        ],
        3,
        "absolute bottom-5 left-1/2 -translate-x-1/2"
      )}
    </>
  ),
}

/* Built around one line of text, selected. */
const text: Scene = {
  alt: "A text editor with a sentence selected, the formatting bar over it and a menu of headings",
  draw: (i) => (
    <>
      <div className="absolute top-9 left-1/2 h-120 w-148 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-t-xl bg-background px-12 pt-12 shadow-[0_14px_36px_rgb(20_20_22/0.1)] @max-xl:px-5 dark:ring-1 dark:ring-white/10">
        <p className="text-3xl font-semibold tracking-tight">
          How to read a tide table
        </p>
        <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground">
          The table gives two highs and two lows for most days. Start with the
          next low.
        </p>
        <div className="relative mt-17">
          <Panel className="absolute -top-13 left-0 z-10 flex items-center gap-0.5 p-1">
            {[
              "bold",
              "italic",
              "underline",
              "strikethrough",
              "text-quote",
              "type-size",
              "language",
            ].map((name, k) => (
              <span
                key={name}
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg",
                  !k && "bg-foreground text-background",
                  k > 4 && "@max-xl:hidden"
                )}
              >
                {i(name, 18)}
              </span>
            ))}
            <span className="mx-1 h-5 w-px bg-border" />
            <span className="flex items-center gap-1.5 px-2 text-[13px] font-medium">
              {i("spell-check", 18, "text-sc-green")} 0
            </span>
          </Panel>
          <p className="text-[15px] leading-relaxed">
            <span className="bg-sc-blue/22 font-semibold">
              Count back two hours and that is when to leave
            </span>
            , so the walk out is dry and the walk home is too.
          </p>
        </div>
        <div className="relative mt-4 flex items-center gap-2 text-[15px] text-muted-foreground">
          {i("slash", 18)} heading
          <span className="h-5 w-px bg-foreground" />
          <Panel className="absolute top-8 left-0 w-60 p-1.5 text-[13px] text-foreground">
            {[
              ["heading-1", "Title", "32"],
              ["heading-2", "Heading", "24"],
              ["heading-3", "Small heading", "18"],
            ].map(([icon, label, size], k) => (
              <span
                key={icon}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-lg px-2",
                  k === 1 && "bg-muted font-medium"
                )}
              >
                {i(icon!, 19)}
                <span className="flex-1">{label}</span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {size}
                </span>
              </span>
            ))}
          </Panel>
        </div>
      </div>
    </>
  ),
}

/* Built around the drawing of the thing being made. */
const tools: Scene = {
  alt: "A building plan for a shelf with its measurements, and the tools the next step needs",
  draw: (i) => (
    <>
      <div className="absolute inset-0 bg-[#24507e]" />
      <Backdrop className="text-white">
        {range(33).map((k) => (
          <path
            key={`v${k}`}
            d={`M${k * 24} 0V480`}
            stroke="currentColor"
            strokeOpacity={k % 4 ? 0.06 : 0.14}
          />
        ))}
        {range(21).map((k) => (
          <path
            key={`h${k}`}
            d={`M0 ${k * 24}H768`}
            stroke="currentColor"
            strokeOpacity={k % 4 ? 0.06 : 0.14}
          />
        ))}
      </Backdrop>
      <svg
        viewBox="0 0 400 400"
        className="absolute top-1/2 left-12 size-100 -translate-y-1/2 text-white @max-xl:top-3 @max-xl:left-1/2 @max-xl:size-64 @max-xl:-translate-x-1/2 @max-xl:translate-y-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M90 60V350M102 60V350M318 60V350M330 60V350M90 60H102M318 60H330M90 350H102M318 350H330" />
        {[90, 180, 270].map((y) => (
          <path
            key={y}
            d={`M102 ${y}H318V${y + 12}H102z`}
            fill="#fff"
            fillOpacity=".16"
          />
        ))}
        <path
          d="M102 350L318 60M102 60L318 350"
          strokeOpacity=".35"
          strokeDasharray="5 6"
        />
        <g strokeOpacity=".8">
          <path d="M90 34H330M90 26V42M330 26V42M56 60V350M48 60H64M48 350H64M350 102V180M344 102H356M344 180H356" />
        </g>
        <g
          fill="currentColor"
          stroke="none"
          className="font-mono text-[14px]"
          textAnchor="middle"
        >
          <text x="210" y="24">
            80 cm
          </text>
          <text x="40" y="210" transform="rotate(-90 40 210)">
            96 cm
          </text>
          <text x="380" y="146">
            30
          </text>
        </g>
        {[96, 186, 276].map((y) =>
          [96, 324].map((x) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="currentColor" />
          ))
        )}
      </svg>
      <Panel className="absolute top-1/2 right-7 w-64 -translate-y-1/2 p-4 @max-xl:top-auto @max-xl:right-4 @max-xl:bottom-4 @max-xl:left-4 @max-xl:w-auto @max-xl:translate-y-0">
        <Caption end="Step 3 of 5">Hall shelf</Caption>
        <p className="mt-2 text-[15px] font-semibold">Fix the middle board</p>
        <div className="mt-3.5 grid grid-cols-3 gap-1.5">
          {[
            ["drill", "6 mm"],
            ["screwdriver", "Cross"],
            ["ruler", "1 m"],
            ["hammer", "Light"],
            ["wrench", "10 mm"],
            ["bolt", "8 mm"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-17 flex-col items-center justify-center gap-1.5 rounded-xl text-[11px] font-medium",
                k < 2 ? "bg-sc-amber/18 text-sc-amber" : "bg-muted",
                k > 2 && "@max-xl:hidden"
              )}
            >
              {i(icon!, 24)} {label}
            </span>
          ))}
        </div>
        <Press solid className="mt-3.5 h-10 w-full rounded-xl">
          {i("ruler-dimension-line", 18)} Measured, next
        </Press>
      </Panel>
    </>
  ),
}

/* Built around a page open in a browser. */
const web: Scene = {
  alt: "A ferry company's page open in a browser, with the share menu dropped down",
  draw: (i) => (
    <>
      <div className="absolute top-9 left-1/2 w-164 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-t-2xl bg-background shadow-[0_14px_36px_rgb(20_20_22/0.1)] dark:ring-1 dark:ring-white/10">
        <div className="flex items-center gap-1.5 px-3 pt-2.5">
          {[
            ["earth", "Skerry Line"],
            ["rss", "Harbour news"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-8 w-38 items-center gap-2 rounded-lg px-2.5 text-xs font-medium",
                k ? "text-muted-foreground @max-xl:hidden" : "bg-muted"
              )}
            >
              {i(icon!, 15)} {label}
            </span>
          ))}
          <span className="ml-auto text-muted-foreground">{i("wifi", 17)}</span>
        </div>
        <div className="flex items-center gap-2.5 border-b p-3 text-muted-foreground">
          <span className="@max-xl:hidden">{i("house", 19)}</span>
          <span className="flex h-9 flex-1 items-center gap-2 rounded-lg bg-muted px-3 text-[13px]">
            {i("search", 16)}
            <span className="text-foreground">skerryline.example</span>
            <span className="ml-auto text-sc-amber">
              {i("bookmark", 17, undefined, true)}
            </span>
          </span>
          <span className="flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
            {i("share", 18)}
          </span>
          <span className="@max-xl:hidden">{i("settings", 19)}</span>
        </div>
        <div className="relative h-90 overflow-hidden">
          <Photo name="ferry" className="absolute inset-0" />
          <div className="absolute inset-0 bg-linear-to-r from-[#10243c]/75 to-transparent" />
          <div className="absolute top-12 left-8 max-w-64 text-white">
            <p className="text-4xl leading-[1.05] font-semibold tracking-tight @max-xl:text-3xl">
              Out to the islands by noon
            </p>
            <p className="mt-3 text-sm text-white/85 @max-xl:hidden">
              Four boats a day, all winter.
            </p>
            <span className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-black @max-xl:hidden">
              {i("navigation", 17)} See the route
            </span>
          </div>
        </div>
      </div>
      <Panel className="absolute top-35 right-[calc(50%-19rem)] w-58 p-1.5 text-[13px] @max-xl:top-auto @max-xl:right-8 @max-xl:bottom-5">
        {[
          ["link-2", "Copy the link"],
          ["bookmark-plus", "Add to bookmarks"],
          ["nfc", "Send to a phone nearby"],
          ["globe-search", "Search this site"],
        ].map(([icon, label], k) => (
          <span
            key={icon}
            className={cn(
              "flex h-10 items-center gap-3 rounded-lg px-2.5",
              !k && "bg-muted font-medium"
            )}
          >
            {i(icon!, 19)} {label}
          </span>
        ))}
      </Panel>
    </>
  ),
}

export const MAKING: Record<string, Scene> = {
  Layout: layout,
  Mail: mail,
  Math: math,
  Media: media,
  Pointers: pointers,
  Shapes: shapes,
  Stationery: stationery,
  Text: text,
  Tools: tools,
  Web: web,
}
