import { PhoneToggleFace } from "@/components/phone-toggle"
import {
  Board,
  Caption,
  Dots,
  Face,
  Level,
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

/* Built around where the parcel has got to. */
const commerce: Scene = {
  alt: "A backpack on its way: ordered, packed and sent, now in the van, at the door at 14:24",
  draw: (i) => (
    <Middle>
      <Panel className="flex w-full max-w-160 gap-7 p-2.5">
        <div className="relative w-60 shrink-0 overflow-hidden rounded-xl @max-xl:hidden">
          <Photo name="bag-tan" className="absolute inset-0" />
          <span className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-2.5 rounded-xl bg-white p-2 text-[13px] leading-tight font-medium text-black shadow-sm">
            <Tile className="bg-[#d4584a] text-white">
              {i("shopping-bag", 19)}
            </Tile>
            <span>
              Field backpack
              <span className="block text-xs font-normal text-black/55">
                Order 4418
              </span>
            </span>
          </span>
        </div>
        <div className="min-w-0 flex-1 py-4 pr-4 @max-xl:px-3">
          <p className="text-[13px] text-muted-foreground">
            Your parcel arrives
          </p>
          <p className="mt-0.5 text-[2.6rem] leading-none font-semibold tracking-tighter">
            Today, 14:24
          </p>
          <ol className="mt-5 -mb-1">
            {[
              ["shopping-bag-check", "Ordered", "Thu 09:12"],
              ["package-check", "Packed in Tampere", "Fri 16:40"],
              ["truck-fast", "On the road", "Sat 22:05"],
              ["truck", "Three stops away", "with Sol"],
              ["package-open", "Your front door", "14:24"],
            ].map(([icon, title, when], k) => (
              <li key={icon} className="relative flex h-14 items-center gap-4">
                {k < 4 && (
                  <span
                    className={cn(
                      "absolute top-1/2 left-[21px] h-14 border-l-2",
                      k < 3 && "border-sc-green"
                    )}
                  />
                )}
                <span className="relative flex w-11 shrink-0 justify-center">
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full",
                      k < 3 && "bg-sc-green text-white dark:text-black",
                      k === 3 &&
                        "size-11 bg-sc-blue text-white shadow-[0_0_0_6px_color-mix(in_oklab,var(--sc-blue)_20%,var(--background))] dark:text-black",
                      k === 4 && "bg-muted text-muted-foreground"
                    )}
                  >
                    {i(icon!, k === 3 ? 23 : 19)}
                  </span>
                </span>
                <span
                  className={cn(
                    "flex-1 truncate",
                    k === 3 ? "text-base font-semibold" : "text-sm",
                    k === 4 && "text-muted-foreground"
                  )}
                >
                  {title}
                </span>
                {k === 3 ? (
                  <Face name="Sol" tone="green" className="size-10" />
                ) : (
                  <span className="text-[13px] text-muted-foreground">
                    {when}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Panel>
    </Middle>
  ),
}

/** A point on the dial, 0 to 1 over 270 degrees, with the gap at the foot. */
const round = (value: number, r: number) => {
  const turn = ((-225 + value * 270) * Math.PI) / 180
  return [+(r * Math.cos(turn)).toFixed(1), +(r * Math.sin(turn)).toFixed(1)]
}
/** One path for many ticks: sixty lines on one screen is weight. */
const ticks = (from: number, to: number) =>
  range(to - from)
    .map((k) => {
      const at = (from + k) / 60
      return `M${round(at, 136).join(" ")}L${round(at, 150).join(" ")}`
    })
    .join("")

/* Built around one knob, and the lamp it turns up. */
const controls: Scene = {
  alt: "A large knob at 64%, with the lamp it controls glowing beside it",
  draw: (i) => {
    const [x, y] = round(0.64, 88)
    return (
      <>
        <Photo name="lamp" className="absolute inset-0 object-left" />
        <div className="absolute inset-0 bg-linear-to-r from-[#cbc2ba] via-[#cbc2ba]/95 via-38% to-transparent to-62% @max-xl:bg-[radial-gradient(circle_at_50%_38%,#ffedc4,#cbc2ba_68%)]" />
        <div className="absolute top-5 left-7 size-90 @max-xl:top-4 @max-xl:left-1/2 @max-xl:size-76 @max-xl:-translate-x-1/2">
          <svg
            viewBox="-180 -180 360 360"
            className="size-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="knob-rim" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop stopColor="#ffffff" />
                <stop offset="1" stopColor="#bdb4ab" />
              </linearGradient>
              <linearGradient id="knob-face" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop stopColor="#e4ded7" />
                <stop offset="1" stopColor="#fbf9f6" />
              </linearGradient>
            </defs>
            <g strokeWidth="3.5" strokeLinecap="round">
              <path d={ticks(0, 39)} stroke="#e0871b" />
              <path d={ticks(39, 61)} stroke="#000" opacity="0.16" />
            </g>
            <circle
              r="118"
              fill="url(#knob-rim)"
              className="drop-shadow-[0_22px_26px_rgb(60_45_30/0.4)]"
            />
            <circle r="106" fill="url(#knob-face)" />
            <circle cx={x} cy={y} r="7" fill="#e0871b" />
            {(
              [
                ["light-min", -0.075],
                ["light-max", 1.075],
              ] as const
            ).map(([name, at]) => {
              const [left, top] = round(at, 146)
              return (
                <g
                  key={name}
                  transform={`translate(${left! - 15} ${top! - 15})`}
                >
                  {i(name, 30, "text-black/75")}
                </g>
              )
            })}
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-7xl font-semibold tracking-tighter text-black">
            64<span className="text-3xl">%</span>
          </span>
        </div>
        <Panel className="absolute inset-x-6 bottom-6 flex h-18 items-center gap-6 px-4 text-[13px] @max-xl:inset-x-4 @max-xl:bottom-4">
          <span className="flex items-center gap-3">
            <Tile className="size-10 bg-sc-amber text-white dark:text-black">
              {i("power", 21)}
            </Tile>
            <Two title="Hall lamp" sub="On since 16:10" />
          </span>
          <span className="flex flex-1 items-center gap-3 border-l pl-6 @max-xl:hidden">
            {i("slider-horizontal", 20)} Warmth
            <Level value={70} className="bg-sc-amber" />
          </span>
          <span className="flex items-center gap-3 border-l pl-6 @max-xl:ml-auto @max-xl:border-0 @max-xl:pl-0">
            <span className="flex items-center gap-2.5 @max-xl:hidden">
              {i("reduce-motion", 20)} Fade slowly
            </span>
            <PhoneToggleFace on />
          </span>
        </Panel>
      </>
    )
  },
}

/* Built around how much charge is left in each. */
const devices: Scene = {
  alt: "Six nearby devices, each in a ring that shows its battery",
  draw: (i) => (
    <Middle className="flex-col gap-3">
      <Panel className="w-full max-w-136 p-5">
        <Caption
          end={
            <span className="flex items-center gap-1.5 text-sc-blue">
              {i("bluetooth-searching", 15)} Looking
            </span>
          }
        >
          Nearby
        </Caption>
        <div className="mt-5 grid grid-cols-3 gap-y-5">
          {(
            [
              ["laptop", "Studio", 82, "text-sc-green"],
              ["smartphone", "Phone", 64, "text-sc-green"],
              ["tablet", "Sketchpad", 41, "text-sc-amber"],
              ["keyboard", "Keyboard", 91, "text-sc-green"],
              ["gamepad", "Gamepad", 12, "text-sc-red"],
              ["mouse", "Mouse", 57, "text-sc-green"],
            ] as const
          ).map(([icon, name, charge, ink]) => (
            <span key={icon} className="flex flex-col items-center">
              <span className="@max-xl:[zoom:0.8]">
                <Ring value={charge / 100} size={96} width={7} className={ink}>
                  {i(icon, 38)}
                </Ring>
              </span>
              <span className="mt-2.5 text-[13px] font-medium">{name}</span>
              <span className={cn("text-xs tabular-nums", ink)}>{charge}%</span>
            </span>
          ))}
        </div>
      </Panel>
      <div className="flex w-full max-w-136 gap-3">
        <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-background p-2.5">
          <Tile>{i("printer", 19)}</Tile>
          <Two title="Printer" sub="Two pages left" />
        </div>
        <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-background p-2.5 @max-xl:hidden">
          <Tile>{i("server", 19)}</Tile>
          <Two title="Backups" sub="Today, 03:00" />
        </div>
      </div>
    </Middle>
  ),
}

/* Built around the lines between the boxes. */
const diagrams: Scene = {
  alt: "A flowchart on a canvas: an order is checked, then packed or held until stock arrives",
  draw: (i) => (
    <>
      <Dots />
      <Board>
        <svg
          viewBox="0 0 768 480"
          className="absolute inset-0 size-full text-foreground/45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M384 92v44M384 192v28q0 12-12 12H302q-12 0-12 12v28M384 220q0 12 12 12h70q12 0 12 12v28M290 328v28q0 12 12 12h70q12 0 12 12v10" />
          <path
            d="M532 300h64q12 0 12-12V176q0-12-12-12H474"
            strokeDasharray="5 5"
          />
          {[
            "M379 129l5 7 5-7",
            "M285 265l5 7 5-7",
            "M473 265l5 7 5-7",
            "M379 383l5 7 5-7",
            "M481 159l-7 5 7 5",
          ].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        {(
          [
            ["flow-terminator", "Order placed", 384, 64, "text-sc-green"],
            ["flow-manual-input", "Check the stock", 384, 164, "text-sc-blue"],
            ["flow-document", "Print a label", 290, 300, "text-sc-amber"],
            ["flow-delay", "Hold it", 478, 300, "text-sc-violet"],
            ["flow-stored-data", "Save the order", 384, 418, "text-sc-red"],
          ] as const
        ).map(([icon, label, x, y, ink], k) => (
          <div
            key={icon}
            style={{ left: x, top: y }}
            className={cn(
              "absolute flex h-14 -translate-1/2 items-center gap-2.5 rounded-xl bg-background pr-4 pl-3 text-[13px] font-medium whitespace-nowrap shadow-sm",
              k === 2 && "ring-2 ring-sc-blue"
            )}
          >
            <span className={ink}>{i(icon, 24)}</span>
            {label}
            {k === 2 &&
              [
                "-top-1 -left-1",
                "-top-1 -right-1",
                "-bottom-1 -left-1",
                "-right-1 -bottom-1",
              ].map((place) => (
                <span
                  key={place}
                  className={cn(
                    "absolute size-2 rounded-xs border border-sc-blue bg-background",
                    place
                  )}
                />
              ))}
          </div>
        ))}
        {[
          ["Yes", 330],
          ["No", 438],
        ].map(([word, x]) => (
          <span
            key={word}
            style={{ left: x, top: 232 }}
            className="absolute -translate-1/2 rounded-md bg-muted px-1.5 font-mono text-[11px] text-muted-foreground"
          >
            {word}
          </span>
        ))}
      </Board>
      <Panel className="absolute top-1/2 left-5 flex -translate-y-1/2 flex-col gap-1 p-1.5 @max-xl:hidden">
        {[
          "flow-terminator",
          "flow-document",
          "flow-display",
          "flow-manual-operation",
          "gate-and",
          "gate-or",
          "workflow",
        ].map((name, k) => (
          <span
            key={name}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg",
              k === 1 ? "bg-foreground text-background" : ""
            )}
          >
            {i(name, 20)}
          </span>
        ))}
      </Panel>
    </>
  ),
}

/* Built around four pictures and one word. */
const education: Scene = {
  alt: "A Finnish lesson asking which picture means reppu, with the backpack picked",
  draw: (i) => (
    <Middle>
      <div className="relative w-full max-w-120">
        <Panel className="relative p-5">
          <div className="flex items-center gap-3">
            {i("flashcards", 20)}
            <div className="flex flex-1 gap-1">
              {range(8).map((k) => (
                <span
                  key={k}
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    k < 5 ? "bg-sc-green" : "bg-muted"
                  )}
                />
              ))}
            </div>
            <span className="flex items-center gap-1.5 text-[13px] font-medium">
              {i("student", 19)} Yara
            </span>
          </div>
          <p className="mt-6 text-center text-2xl font-semibold tracking-tight">
            Which one is <span className="text-sc-green">reppu</span>?
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {["abacus", "backpack", "graduation-cap", "teacher"].map(
              (name, k) => (
                <span
                  key={name}
                  className={cn(
                    "flex h-25 items-center justify-center rounded-xl",
                    k === 1
                      ? "bg-sc-green/12 text-sc-green ring-2 ring-sc-green"
                      : "bg-muted"
                  )}
                >
                  {i(name, 48)}
                </span>
              )
            )}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <Two title="That's it, the backpack" sub="Three in a row" />
            <Press solid className="h-9 px-4">
              Next word
            </Press>
          </div>
        </Panel>
      </div>
    </Middle>
  ),
}

/* Built around the row of faces that opens over a message. */
const emoji: Scene = {
  alt: "A group chat with the reaction picker open over a message",
  draw: (i) => (
    <Middle>
      <div className="w-full max-w-124">
        <div className="flex items-end gap-2.5">
          <Face name="Sol" tone="green" className="size-8" />
          <span className="rounded-2xl rounded-bl-md bg-background px-4 py-2.5 text-sm">
            They kept the corner stall for us
          </span>
        </div>
        <Panel className="relative z-10 mt-14 ml-10 flex w-fit items-end gap-1 rounded-full px-3 py-2 text-sc-amber @max-xl:ml-0 @max-xl:gap-0 @max-xl:px-2">
          {[
            "thumbs-up",
            "face-heart-eyes",
            "face-tears-joy",
            "face-star-eyes",
            "face-sunglasses",
            "face-crying",
          ].map((name, k) => (
            <span
              key={name}
              className={cn(
                "relative flex size-10 items-center justify-center",
                k === 3 && "-mt-6 size-16",
                k === 5 && "@max-xl:hidden"
              )}
            >
              {k === 3 && (
                <span className="absolute -top-7 rounded-md bg-foreground px-2 py-0.5 text-xs whitespace-nowrap text-background">
                  Amazing
                </span>
              )}
              {i(name, k === 3 ? 56 : 30)}
            </span>
          ))}
          <span className="flex size-10 items-center justify-center text-muted-foreground">
            {i("face-smile-plus", 26)}
          </span>
        </Panel>
        <div className="mt-2 flex items-end gap-2.5">
          <Face name="Ines" tone="amber" className="size-8" />
          <span className="relative rounded-2xl rounded-bl-md bg-background px-4 py-2.5 text-sm">
            And we sold every single bowl
            <span className="absolute -bottom-5 left-3 flex gap-1">
              {[
                ["face-laugh", "4"],
                ["thumbs-up", "11"],
              ].map(([name, count]) => (
                <span
                  key={name}
                  className="flex h-7 items-center gap-1 rounded-full bg-background px-2 text-xs font-medium ring-2 ring-muted"
                >
                  {i(name!, 16, "text-sc-amber")} {count}
                </span>
              ))}
            </span>
          </span>
        </div>
        <div className="mt-11 flex justify-end">
          <span className="flex items-center gap-2.5 rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-sm text-background">
            Dinner is on me {i("party-popper", 20)}
          </span>
        </div>
        <div className="mt-5 flex h-11 items-center gap-3 rounded-xl bg-background px-3.5 text-sm text-muted-foreground">
          <span className="flex-1">Message</span>
          {i("ghost", 20)}
          {i("face-smile", 20)}
        </div>
      </div>
    </Middle>
  ),
}

/* Built around an open folder of every kind of file. */
const files: Scene = {
  alt: "A folder open in a file window, with eight kinds of file and an upload running",
  draw: (i) => (
    <Middle>
      <div className="relative w-full max-w-160">
        <Panel className="flex h-94 overflow-hidden">
          <div className="w-42 shrink-0 space-y-0.5 border-r p-2.5 text-[13px] @max-xl:hidden">
            <Caption className="px-2 pt-2 pb-2">Folders</Caption>
            {[
              ["folder-open", "Print fair"],
              ["folder", "Trips"],
              ["folder-lock", "Contracts"],
              ["archive", "Old sites"],
              ["bin", "Deleted"],
            ].map(([icon, label], k) => (
              <span
                key={icon}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-lg px-2",
                  k ? "text-muted-foreground" : "bg-muted font-medium"
                )}
              >
                {i(icon!, 18, undefined, !k)} {label}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 p-4">
            <div className="flex items-center gap-3">
              <Two title="Print fair" sub="8 files, 412 MB" />
              {i("clipboard", 18, "text-muted-foreground")}
              {i("paperclip", 18, "text-muted-foreground")}
              <Press>{i("folder-plus", 17)} New</Press>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-1 @max-xl:grid-cols-3">
              {(
                [
                  ["file-pdf", "Poster", "text-sc-red"],
                  ["file-png", "Map", "text-sc-blue"],
                  ["file-xls", "Budget", "text-sc-green"],
                  ["file-mov", "Harbour cut", "text-sc-violet"],
                  ["file-doc", "Brief", "text-sc-blue"],
                  ["file-zip", "Fonts", "text-sc-amber"],
                  ["file-mp3", "Jingle", "text-sc-violet"],
                  ["file-svg", "Logo", "text-sc-amber"],
                ] as const
              ).map(([icon, label, ink], k) => (
                <span
                  key={icon}
                  className={cn(
                    "flex h-30 flex-col items-center justify-center gap-2.5 rounded-xl text-[13px]",
                    k === 1 && "bg-muted",
                    k > 5 && "@max-xl:hidden"
                  )}
                >
                  {i(icon, 48, ink)}
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Panel>
        <Panel className="absolute -right-3 -bottom-5 w-66 p-3 @max-xl:right-4">
          <div className="flex items-center gap-2.5">
            <Tile>{i("file-arrow-up", 19)}</Tile>
            <Two title="Stall photos" sub="3 of 5 sent" />
            <span className="text-xs text-muted-foreground">62%</span>
          </div>
          <span className="mt-2.5 block h-1 overflow-hidden rounded-full bg-muted">
            <span className="block h-full w-[62%] rounded-full bg-foreground" />
          </span>
        </Panel>
      </div>
    </Middle>
  ),
}

export const OBJECTS: Record<string, Scene> = {
  Commerce: commerce,
  Controls: controls,
  Devices: devices,
  Diagrams: diagrams,
  Education: education,
  Emoji: emoji,
  Files: files,
}
