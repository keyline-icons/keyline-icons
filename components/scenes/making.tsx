import {
  Backdrop,
  Board,
  Caption,
  Dots,
  Drawn,
  Face,
  Glass,
  Middle,
  Panel,
  Phone,
  Photo,
  Press,
  Two,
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

/* Built around the message being pulled aside, on a phone. */
const mail: Scene = {
  alt: "An inbox on an iPhone with one message pulled aside to snooze or finish it, and a second iPhone with a message open",
  draw: (i) => (
    <div className="absolute inset-0 bg-[#d9d4ee] dark:bg-[#262338]">
      <Phone
        status={
          <>
            {i("wifi", 18)} {i("battery-full", 22)}
          </>
        }
        className="top-8 left-14 origin-top-left scale-[0.84] @max-xl:top-6 @max-xl:left-1/2 @max-xl:origin-top @max-xl:-translate-x-1/2 @max-xl:scale-[0.8]"
      >
        <div className="flex items-center justify-between px-5 pt-4 pb-3">
          <span className="text-[2rem] leading-tight font-semibold tracking-tight">
            Inbox
          </span>
          <span className="flex size-11 items-center justify-center rounded-full bg-foreground text-background">
            {i("mail-plus", 22)}
          </span>
        </div>
        <div className="flex gap-2 px-5 pb-4 text-sm font-medium">
          {[
            ["inbox", "All"],
            ["mail-dot", "Unread"],
            ["messages", "Chats"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-9 items-center gap-2 rounded-full px-3.5",
                k ? "bg-muted" : "bg-sc-violet text-white dark:text-black"
              )}
            >
              {i(icon!, 18)} {label}
            </span>
          ))}
        </div>
        {(
          [
            ["Ines Duarte", "The corner stall is ours", "9:20", 1],
            ["Otto Brandt", "Signed, sending it back now", "8:47", 0],
            ["Sol Reyes", "Photos from Friday", "Fri", 1],
            ["Yara Haddad", "Swim on Sunday?", "Fri", 0],
            ["Emil Aro", "The blue came out right", "Thu", 0],
          ] as const
        ).map(([name, line, when, fresh], k) => (
          <div key={name} className="relative h-19 overflow-hidden border-t">
            {k === 1 && (
              <div className="absolute inset-y-0 left-0 flex text-xs font-medium text-white dark:text-black">
                <span className="flex w-19 flex-col items-center justify-center gap-1 bg-sc-green">
                  {i("mail-check", 23)} Done
                </span>
                <span className="flex w-19 flex-col items-center justify-center gap-1 bg-sc-amber">
                  {i("bell-z", 23)} Later
                </span>
              </div>
            )}
            <div
              className={cn(
                "relative flex h-full w-88 items-center gap-3.5 bg-background px-5",
                k === 1 && "translate-x-38 shadow-[-8px_0_20px_rgb(0_0_0/0.08)]"
              )}
            >
              <Face name={name} tone="violet" className="size-12" />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="flex items-center gap-2 text-base font-semibold">
                  {name}
                  {!!fresh && (
                    <span className="size-2.5 rounded-full bg-sc-blue" />
                  )}
                </span>
                <span className="block truncate text-sm text-muted-foreground">
                  {line}
                </span>
              </span>
              <span className="text-[13px] text-muted-foreground">{when}</span>
            </div>
          </div>
        ))}
      </Phone>
      <Phone
        status={
          <>
            {i("wifi", 18)} {i("battery-full", 22)}
          </>
        }
        className="top-16 right-14 origin-top-right scale-[0.84] @max-xl:hidden"
      >
        <div className="flex items-center gap-2 px-4 pt-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-muted">
            {i("chevron-left", 21)}
          </span>
          <span className="flex-1" />
          {["mail-arrow-down", "bell-z", "mail-minus"].map((name) => (
            <span
              key={name}
              className="flex size-10 items-center justify-center rounded-full bg-muted"
            >
              {i(name, 20)}
            </span>
          ))}
        </div>
        <p className="px-5 pt-4 text-2xl font-semibold tracking-tight">
          Photos from Friday
        </p>
        <div className="flex items-center gap-3 px-5 pt-3.5">
          <Face name="Sol" tone="green" className="size-11" />
          <Two title="Sol Reyes" sub="To you and Ines" />
          <span className="text-[13px] text-muted-foreground">Fri</span>
        </div>
        <p className="px-5 pt-4 text-[15px] leading-relaxed">
          Forty-one, and six are good. The ferry is my favourite.
        </p>
        <div className="mx-5 mt-4 grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl">
          {["ferry", "loch", "lake", "monstera"].map((name, k) => (
            <span key={name} className="relative overflow-hidden">
              <Photo name={name} className="absolute inset-0" />
              {k === 3 && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-2xl font-semibold text-white">
                  +37
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="mx-5 mt-4 grid grid-cols-2 gap-2 text-sm font-medium">
          {[
            ["reply", "Reply"],
            ["forward", "Forward"],
          ].map(([icon, label], k) => (
            <span
              key={icon}
              className={cn(
                "flex h-12 items-center justify-center gap-2 rounded-full",
                k ? "bg-muted" : "bg-foreground text-background"
              )}
            >
              {i(icon!, 20)} {label}
            </span>
          ))}
        </div>
      </Phone>
    </div>
  ),
}

/** The calculator's keys, a row at a time. One character is its own label. */
const KEYS = [
  "parenthesis-left parenthesis-right radical pi divide",
  "sigma 7 8 9 asterisk",
  "function 4 5 6 minus",
  "angle 1 2 3 plus",
  "infinity 0 . plus-forward-slash-minus equal",
].map((row) => row.split(" "))

/**
 * A place on the calculator in `keypad.webp`, which lies flat and is seen from
 * above: along its width, down its length, and up off it.
 */
const lying = (x: number, y: number, up = 0) =>
  `matrix(.866 .5 -.866 .5 ${(427.5 + (x - y) * 0.866).toFixed(1)} ${34 + (x + y) / 2 - up})`

/* Built around one sum, on a calculator lying on the digits of pi. */
const math: Scene = {
  alt: "A calculator lying on the digits of pi, working out the square root of 144 divided by pi",
  draw: (i) => (
    <Drawn name="keypad" focus={545}>
      <g className="fill-white font-medium tabular-nums">
        <g className="text-white/75">
          <g transform={lying(194, 31)}>{i("radical", 22)}</g>
          <text
            transform={lying(258, 49)}
            textAnchor="end"
            fontSize="20"
            fillOpacity="0.75"
          >
            144
          </text>
          <g transform={lying(264, 33)}>{i("divide", 18)}</g>
          <g transform={lying(288, 31)}>{i("pi", 22)}</g>
        </g>
        <g transform={lying(122, 65)} className="text-[#f5ad42]">
          {i("equal-approximately", 28)}
        </g>
        <text
          transform={lying(312, 95)}
          textAnchor="end"
          fontSize="45"
          className="font-semibold tracking-tight"
        >
          3.8197
        </text>
        {KEYS.map((row, r) =>
          row.map((key, c) => {
            const [x, y] = [51 + 62 * c, 149 + 62 * r]
            return key.length === 1 ? (
              <text
                key={key}
                transform={lying(x, y + 10, 15)}
                textAnchor="middle"
                fontSize="29"
              >
                {key}
              </text>
            ) : (
              <g
                key={key}
                transform={lying(x - 14, y - 14, 15)}
                className={c === 4 ? "text-black" : undefined}
              >
                {i(key, 28)}
              </g>
            )
          })
        )}
      </g>
    </Drawn>
  ),
}

/**
 * A place on the face of the player in `blocks.webp`, which stands up and is
 * turned to the left: along it, down it, and out from it.
 */
const standing = (x: number, y: number, out = 0) =>
  `matrix(.866 .5 0 1 ${(196 + (x - out) * 0.866).toFixed(1)} ${35 + y + (x + out) / 2})`

/* Built around the player, and the sound running out through the blocks. */
const media: Scene = {
  alt: "A music player standing on a field of blocks that rise and light up with the song",
  draw: (i) => (
    <Drawn name="blocks" focus={384}>
      <text
        transform={standing(118, 59)}
        fontSize="25"
        className="fill-white font-semibold tracking-tight"
      >
        Heat lightning
      </text>
      <text
        transform={standing(118, 83)}
        fontSize="14.5"
        className="fill-white/65"
      >
        Saltmarsh, live
      </text>
      <g className="text-white/85">
        <g transform={standing(316, 39)}>{i("list-music", 22)}</g>
        <g transform={standing(352, 39)}>{i("airplay", 22)}</g>
      </g>
      {(
        [
          ["shuffle", 51, 23, false],
          ["skip-back", 115, 25, true],
          ["pause", 200, 31, true],
          ["skip-forward", 285, 25, true],
          ["repeat", 349, 23, false],
        ] as const
      ).map(([name, x, size, on]) => (
        <g
          key={name}
          transform={standing(x - size / 2, 187 - size / 2, 11)}
          className={name === "pause" ? "text-black" : undefined}
        >
          {i(name, size, undefined, on)}
        </g>
      ))}
    </Drawn>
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

/**
 * Where the visitors came from, and the city each group is lit in: how far from
 * the middle of `globe.webp` it is, worked out as the globe was drawn.
 */
const VISITS = [
  ["link", "512", "From a link", "var(--sc-blue)", [-45, -67.6]],
  ["search", "438", "From search", "var(--sc-green)", [46, -108.6]],
  ["bookmark", "211", "Bookmarked", "var(--sc-amber)", [-28, 163.9]],
  ["rss", "123", "From the feed", "var(--sc-red)", [54.9, 93.6]],
] as const

/* Built around everyone on the site at once, behind its own address. */
const web: Scene = {
  alt: "A globe of thin lines behind a glass address bar: 1,284 people on the site now, and how they found it",
  draw: (i) => (
    <div className="dark absolute inset-0 bg-[#0a0a0b] text-white">
      <div className="absolute top-1/2 left-1/2 size-115 -translate-1/2 @max-xl:top-4 @max-xl:size-78 @max-xl:translate-y-0">
        <Photo name="globe" />
        <svg
          viewBox="-230 -230 460 460"
          className="absolute inset-0 size-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {VISITS.map(([icon, , , ink, [x, y]], k) => {
            // Out from the city to the words beside it, level with their middle.
            const [side, end] = [k % 2 ? 1 : -1, k < 2 ? -156 : 156]
            return (
              <g key={icon}>
                <path
                  d={`M${x} ${y}L${side * 128} ${end}H${side * 206}`}
                  stroke="#fff"
                  strokeOpacity="0.7"
                  strokeWidth="1.25"
                  className="@max-xl:hidden"
                />
                <circle cx={x} cy={y} r="17" fill="#0a0a0b" fillOpacity="0.6" />
                <circle cx={x} cy={y} r="17" stroke="#fff" strokeWidth="1.25" />
                <rect
                  x={x - 8}
                  y={y - 8}
                  width="16"
                  height="16"
                  rx="3"
                  transform={`rotate(14 ${x} ${y})`}
                  fill={ink}
                />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="absolute inset-8 grid grid-cols-2 content-between @max-xl:inset-x-5 @max-xl:top-auto @max-xl:bottom-5 @max-xl:gap-4">
        {VISITS.map(([icon, count, label, ink], k) => (
          <span
            key={icon}
            className={cn(
              "flex h-24 w-34 items-center gap-3 @max-xl:h-auto @max-xl:w-auto",
              k % 2 && "justify-self-end @max-xl:justify-self-auto"
            )}
          >
            <span
              style={{ background: ink }}
              className="flex size-10 shrink-0 items-center justify-center rounded-xl text-black"
            >
              {i(icon, 21)}
            </span>
            <span>
              <span className="block text-2xl leading-none font-semibold tracking-tight tabular-nums">
                {count}
              </span>
              <span className="mt-1.5 block text-[13px] leading-none whitespace-nowrap text-white/65">
                {label}
              </span>
            </span>
          </span>
        ))}
      </div>
      <Glass
        bend={["bar.png", 372, 76]}
        fringe
        className="absolute top-1/2 left-1/2 flex h-19 w-93 -translate-1/2 items-center gap-3 rounded-full px-6 text-[19px] font-medium @max-xl:top-43 @max-xl:h-15 @max-xl:w-72 @max-xl:gap-2.5 @max-xl:px-4.5 @max-xl:text-base"
      >
        {i("globe", 24)}
        <span className="flex-1">skerryline.example</span>
        <span className="size-2 rounded-full bg-sc-green" />
        <span className="-ml-1 font-semibold tabular-nums">1,284</span>
      </Glass>
    </div>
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
