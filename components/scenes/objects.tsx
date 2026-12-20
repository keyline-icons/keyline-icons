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

/* Built around the bag. */
const commerce: Scene = {
  alt: "A shop page for a leather backpack, with a discount, delivery and an add to bag button",
  draw: (i) => (
    <Middle>
      <Panel className="flex w-full max-w-152 gap-5 p-2.5 @max-xl:gap-0">
        <div className="relative h-96 w-68 shrink-0 overflow-hidden rounded-xl @max-xl:h-auto @max-xl:w-26">
          <Photo name="bag-tan" className="absolute inset-0" />
          <span className="absolute top-3 left-3 flex h-7 items-center gap-1.5 rounded-lg bg-sc-red px-2 text-xs font-medium text-white dark:text-black">
            {i("badge-percent", 15)} 10% off
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col py-2.5 pr-3 @max-xl:pl-4">
          <Caption end={i("store", 16)}>Ashgrove</Caption>
          <p className="mt-2 text-xl font-semibold tracking-tight">
            Field backpack
          </p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Vegetable tanned, 18 litres
          </p>
          <div className="mt-4 flex gap-2">
            {["bag-tan", "bag-burgundy", "bag-black"].map((name, k) => (
              <span
                key={name}
                className={cn(
                  "size-12 overflow-hidden rounded-lg @max-xl:size-10",
                  !k &&
                    "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                )}
              >
                <Photo name={name} className="object-[50%_60%]" />
              </span>
            ))}
          </div>
          <ul className="mt-5 space-y-3 text-[13px]">
            {[
              ["truck", "Thursday", "Free"],
              ["package-check", "Returns", "30 days"],
              ["coupon", "WINTER10", "-€24"],
            ].map(([icon, label, value], k) => (
              <li
                key={icon}
                className="flex items-center gap-2.5 whitespace-nowrap @max-xl:gap-2"
              >
                {i(icon!, 19)}
                <span className="flex-1">{label}</span>
                <span
                  className={
                    k === 2 ? "text-sc-green" : "text-muted-foreground"
                  }
                >
                  {value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-baseline gap-2 pt-5">
            <span className="text-2xl font-semibold tracking-tight">€216</span>
            <span className="text-sm text-muted-foreground line-through">
              €240
            </span>
          </div>
          <Press solid className="mt-3 h-11 rounded-xl">
            {i("shopping-bag", 18)} Add to bag
          </Press>
        </div>
      </Panel>
    </Middle>
  ),
}

/** A dial: 270 degrees of ticks, lit up to its value. */
function Dial({ value, children }: { value: number; children: string }) {
  const lit = Math.floor(value * 24) + 1
  // One path a colour: a hundred lines on one screen is weight, not drawing.
  const ticks = (from: number, to: number) =>
    range(to - from)
      .map((k) => {
        const turn = ((-225 + (from + k) * 11.25) * Math.PI) / 180
        const at = (r: number) =>
          `${+(r * Math.cos(turn)).toFixed(1)} ${+(r * Math.sin(turn)).toFixed(1)}`
        return `M${at(32)}L${at(38)}`
      })
      .join("")
  return (
    <span className="flex flex-col items-center">
      <svg viewBox="-40 -40 80 80" className="size-20" aria-hidden="true">
        <g strokeWidth="2" strokeLinecap="round">
          <path d={ticks(0, lit)} className="stroke-sc-amber" />
          <path d={ticks(lit, 25)} className="stroke-foreground/15" />
        </g>
        <circle r="25" className="fill-muted" />
        <line
          y1="-20"
          y2="-11"
          transform={`rotate(${-135 + value * 270})`}
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-foreground"
        />
      </svg>
      <span className="mt-1 text-xs text-muted-foreground">{children}</span>
    </span>
  )
}

/* Built around the knobs of a synthesiser. */
const controls: Scene = {
  alt: "A synthesiser with four knobs, eight faders and a few switches",
  draw: (i) => (
    <Middle>
      <Panel className="w-full max-w-160 p-5">
        <div className="flex items-center gap-3">
          <Tile className="bg-sc-green/15 text-sc-green">{i("power", 19)}</Tile>
          <Two title="Dusk 4" sub="Bank B, patch 12" />
          <span className="flex gap-0.5 rounded-xl bg-muted p-1">
            {["knob", "sliders-vertical", "toggles"].map((name, k) => (
              <span
                key={name}
                className={cn(
                  "flex size-8 items-center justify-center rounded-lg",
                  k ? "text-muted-foreground" : "bg-background"
                )}
              >
                {i(name, 18)}
              </span>
            ))}
          </span>
        </div>
        <div className="mt-6 flex items-stretch gap-6 @max-xl:justify-center">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            <Dial value={0.62}>Cutoff</Dial>
            <Dial value={0.3}>Drive</Dial>
            <Dial value={0.85}>Space</Dial>
            <Dial value={0.46}>Glow</Dial>
          </div>
          <div className="flex flex-1 justify-between rounded-xl bg-muted px-4 py-4 @max-xl:hidden">
            {[70, 45, 82, 60, 34, 55, 76, 28].map((value, k) => (
              <span key={k} className="relative flex w-5 justify-center">
                <span className="h-full w-1 rounded-full bg-foreground/12" />
                <span
                  className="absolute bottom-0 w-1 rounded-full bg-foreground/60"
                  style={{ height: `${value}%` }}
                />
                <span
                  className="absolute h-7 w-5 rounded-md bg-background shadow-sm ring-1 ring-foreground/15"
                  style={{ bottom: `calc(${value}% - 14px)` }}
                >
                  <span className="absolute inset-x-1 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-foreground/60" />
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 text-[13px] @max-xl:grid-cols-1">
          <span className="flex items-center gap-2.5">
            {i("toggle-on", 20)} <span className="flex-1">Follow tempo</span>
            <PhoneToggleFace on />
          </span>
          <span className="flex items-center gap-2.5">
            {i("light-min", 20)}
            <Level value={58} />
            {i("light-max", 20)}
          </span>
          <span className="flex items-center gap-2.5">
            {i("reduce-motion", 20)} <span className="flex-1">Calm lights</span>
            <PhoneToggleFace on={false} />
          </span>
          <span className="flex items-center gap-2.5 text-muted-foreground @max-xl:hidden">
            {i("grip-vertical", 20)} Drag to reorder
          </span>
        </div>
      </Panel>
    </Middle>
  ),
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
