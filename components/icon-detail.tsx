"use client"

import * as React from "react"
import { toast } from "sonner"

import { DownloadMenu } from "@/components/download-menu"
import { Check, Copy, RotateCcw } from "@/components/icons"
import {
  artOf,
  CORNERS,
  SHARP_BADGE,
  Glyph,
  STYLES,
  type BrowserIcon,
  type Style,
} from "@/components/glyph"
import { useStoredSettings } from "@/hooks/use-browser-settings"
import {
  RESET_DEFAULTS,
  SETTINGS_PENDING,
  SETTINGS_PREPAINT,
  atResetDefaults,
} from "@/lib/browser-settings"
import { InlineScript } from "@/components/inline-script"
import { Segmented, SegmentedItem } from "@/components/segmented"
import { TickSlider } from "@/components/tick-slider"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  FORMATS,
  MISSING_STYLE,
  PACKAGE_MANAGERS,
  snippet,
  type Format,
  type PackageManager,
} from "@/lib/icon-code"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

/**
 * The reference sizes the true-size strip always draws, in px.
 *
 * The dock deliberately has no ramp: four copies of one drawing was a lot of a
 * small panel spent restating what the grid behind it already showed. A page is
 * the other case. There is no grid behind it, the visitor arrived from a search
 * result rather than from a wall of icons, and the question a page has to
 * answer that the dock does not is whether the drawing survives at 16.
 *
 * These are the sizes shadcn/ui actually renders at: 16 inside a button, 20 in
 * a sidebar row, 24 standalone, 32 in an empty state.
 */
const RAMP = [16, 20, 24, 32] as const

/** The tallest sample the strip has to leave room for. Matches the slider's max. */
const MAX_SIZE = 48

/**
 * The whole interactive half of an icon page: the specimen, what it is drawn
 * with, and the code that reproduces it.
 *
 * A client island inside an otherwise static page. Everything that a crawler
 * has to read — the heading, the tags, the family, the related grid — is
 * server-rendered around this, and this renders at its defaults on the server
 * too, so the markup a crawler is handed already contains the drawing and a
 * copyable snippet rather than an empty box waiting for hydration.
 *
 * Size, stroke and colour are the *browser's* settings, shared through the same
 * cookie the grid writes. That was local state at first, on the argument that
 * 414 pages should not render per request to answer a preference — and it was
 * wrong in use: setting a colour on the grid and opening an icon showed it back
 * in black, and setting one here was forgotten the moment you returned. The
 * cookie is what "how the set is drawn" means, and a page that draws the set
 * has to read it.
 *
 * Read in the browser, because the page around this is built ahead of time.
 * Reading it on the server made every one of these pages render per request:
 * nothing could be cached near the reader or fetched ahead of the click, and a
 * server with nothing warm took four to six seconds. Painting the defaults and
 * correcting them after hydration would be the specimen changing colour and
 * size in front of you, so `SETTINGS_PREPAINT` hides this island until the
 * saved values are in it, for the readers who have any.
 */
export function IconDetail({
  icon,
  facts,
}: {
  icon: BrowserIcon
  /** `dt` and `dd` pairs for the strip under the code, rendered on the server. */
  facts: React.ReactNode
}) {
  /**
   * Size, stroke, colour and the corner treatment, shared with the grid through
   * the cookie.
   *
   * `color` being `null` is "whatever the page's ink is", which is what the
   * drawings do on their own. None of the three reaches the copied markup as a
   * colour: every icon paints from `currentColor`, so the snippet stays
   * inheritable and the tint is a preview of the drawing in your palette rather
   * than an edit to it. Size and stroke do reach it, because they are what the
   * markup says. So does the treatment, which is the cap.
   *
   * Read before `drawn`, because which styles a drawing has is a question about
   * one treatment and the answer arrives with the settings.
   *
   * `showNames` and `columns` come along in the object and are simply not used
   * here — they describe a grid, and there is no grid on this page.
   */
  const [settings, update] = useStoredSettings()
  const { size, stroke, color, corners } = settings

  /*
    Declared after the store above, whose correction React commits at the end
    of this same flush of effects, so the island cannot show the defaults in
    between.
  */
  React.useEffect(() => {
    document.documentElement.removeAttribute(SETTINGS_PENDING)
  }, [])

  const drawn = React.useMemo(
    () => STYLES.filter((style) => artOf(icon, style, corners)),
    [icon, corners]
  )

  const [style, setStyle] = React.useState<Style>(drawn[0] ?? "stroke")

  const [format, setFormat] = React.useState<Format>("svg")
  const [pm, setPm] = React.useState<PackageManager>("npm")
  const [copied, setCopied] = React.useState(false)

  const art = artOf(icon, style, corners) ?? artOf(icon, drawn[0]!, corners)!
  const tint = color ? { color } : undefined

  /**
   * The reference sizes with the chosen one folded in.
   *
   * The slider was the one control on the page that changed nothing you could
   * see: it only reached the copied snippet, so dragging it read as broken.
   * Putting its value in the strip is what makes it visible — a sample appears
   * between the reference sizes and grows as you drag, and at 16, 20, 24 or 32
   * it lands on the sample that is already there rather than duplicating it.
   */
  /*
    Only what this page can change. `showNames` and `columns` belong to the
    grid, so a reader who left the grid at 12 columns would otherwise find
    Reset lit on a page with no columns on it and nothing to undo, and Reset
    leaves them where they were (see `RESET_DEFAULTS`).
  */
  const atDefaults = atResetDefaults(settings)

  const ramp = React.useMemo(
    () => [...new Set<number>([...RAMP, size])].sort((a, b) => a - b),
    [size]
  )

  const code = React.useMemo(
    () => snippet(format, icon.name, style, art, { size, stroke, pm, corners }),
    [format, icon.name, style, art, size, stroke, pm, corners]
  )

  /* Counted after the write resolves; see the same handler in the dock. */
  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
      track("icon_copy", {
        icon: icon.name,
        style,
        format,
        surface: "page",
      })
    } catch {
      toast.error("Couldn't copy", {
        description: "Clipboard access was refused.",
      })
    }
  }, [code, icon.name, style, format])

  /*
    The specimen column steps with the window and the code takes the rest.

    Fixed tracks rather than a fraction, because the tile is square: at
    `lg:grid-cols-2` on a 1440 page the drawing would stand 700px tall, which is
    a poster, not a specimen. Stepping the track instead — 22rem, then 26rem
    past 1280 — keeps the two columns in proportion while the drawing stays a
    size you can take in at once.
  */
  return (
    <div
      data-settings-island=""
      className="grid gap-4 md:grid-cols-[16rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-6"
    >
      <InlineScript html={SETTINGS_PREPAINT} />
      <div className="flex flex-col gap-3">
        {/*
          The drawing filling its box, which is the one view the grid cannot
          give you: at 24px a 2px keyline is two pixels and a 1-unit gap is one.
          Scaled up, the construction is visible — which corners are rounded,
          where the ink stops short of the edge.
        */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
          <span
            className="absolute inset-0 flex p-8 text-foreground"
            style={tint}
          >
            <Glyph art={art} size={24} stroke={stroke} className="size-full" />
          </span>
        </div>

        {/*
          And the same drawing at the sizes it will actually ship at, 1:1. No
          scaling, no box around each one: the point is the pixels, so anything
          drawn beside them competes with them.

          The slot is as tall as the largest sample the slider can ask for, so
          the strip never changes height while you drag — the samples grow
          inside it instead of pushing everything under them down.
        */}
        <div className="flex items-end justify-between gap-2 rounded-lg bg-muted px-4 py-3">
          {ramp.map((px) => (
            <div key={px} className="flex flex-col items-center gap-2">
              <span
                className="flex items-center text-foreground"
                style={{ height: MAX_SIZE, ...tint }}
              >
                <Glyph art={art} size={px} stroke={stroke} />
              </span>
              <span
                className={cn(
                  "text-xs tabular-nums",
                  // The chosen size names itself in full, so the strip says
                  // which sample the slider and the snippet are talking about.
                  px === size
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {px === size ? `${px} px` : px}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-3">
        {/*
          Which weight, and what it is drawn with. A style the icon has not got
          stays in the row and says why on hover: "there is no fill of this" is
          a fact about the drawing, and greying it out silently reads as a bug
          in the page.
        */}
        {/*
          Both rows end level with the code under them. At their own widths they
          stopped at three different places, and the block read as a pile of
          controls. The growth is two to one because there are four styles and
          two corner treatments, which makes all six chips one width.

          The browser's dock was considered here and left out (20 Dec 2026). It
          follows a long grid; on this page the drawing is beside its controls,
          and the four styles are worth more as chips than behind a menu.
        */}
        <div className="flex flex-wrap items-center gap-2">
          <Segmented aria-label="Style" className="grow-2">
            {STYLES.map((s) => {
              const item = (
                <SegmentedItem
                  key={s}
                  active={style === s}
                  disabled={!artOf(icon, s, corners)}
                  onClick={() => setStyle(s)}
                  className="flex-1 justify-center whitespace-nowrap max-sm:px-2"
                >
                  {/* Sentence case by hand, as in the browser: `capitalize`
                      turns two-tone into Two-Tone. */}
                  {s[0].toUpperCase() + s.slice(1)}
                </SegmentedItem>
              )

              return artOf(icon, s, corners) ? (
                item
              ) : (
                <Tooltip key={s}>
                  {/* A disabled button takes no pointer events, so the tooltip
                      hangs off a wrapper rather than off the chip. */}
                  <TooltipTrigger render={<span className="flex flex-1" />}>
                    {item}
                  </TooltipTrigger>
                  <TooltipContent className="max-w-64">
                    No {s} drawing. {MISSING_STYLE}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </Segmented>

          {/*
            The same treatment switch the grid carries, and the same cookie, so
            an icon opened from a sharp grid is already sharp and a treatment
            picked here survives the trip back. No counts: every drawing exists
            in both, which is also why it needs no disabled state beside the
            style chips that do.
          */}
          <Segmented aria-label="Corner treatment" className="grow">
            {CORNERS.map((c) => (
              <SegmentedItem
                key={c}
                active={corners === c}
                onClick={() => update({ corners: c })}
                className="flex-1 justify-center whitespace-nowrap max-sm:px-2"
                badge={c === "sharp" ? SHARP_BADGE : undefined}
              >
                {c === "regular" ? "Rounded" : "Sharp"}
              </SegmentedItem>
            ))}
          </Segmented>

          <TickSlider
            value={size}
            onChange={(next) => update({ size: next })}
            min={16}
            max={48}
            step={1}
            major={(v) => v % 8 === 0}
            label="Icon size in pixels"
            fill
          />

          <TickSlider
            value={stroke}
            onChange={(next) => update({ stroke: next })}
            min={1}
            max={3}
            step={0.25}
            major={Number.isInteger}
            label="Stroke width in pixels"
            fill
          />

          {/*
            The browser's colour control, same shape: a label rather than a
            button, because clicking anywhere on it has to open the OS picker,
            and the only thing that does that is a real `input[type=color]` lying
            invisibly over the top.

            The word "Color" is there until a colour is picked and gone
            afterwards — once the swatch is a colour it states the same fact,
            and the label was only ever naming the default swatch.
          */}
          <label
            title={color ?? "Icon colour"}
            className={cn(
              "relative flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-muted px-2.5 text-sm",
              color && "w-9 justify-center px-0"
            )}
          >
            <span
              aria-hidden="true"
              className="size-4 rounded-full border border-black/10"
              style={{ background: color ?? "currentColor" }}
            />
            {!color && <span>Color</span>}
            <input
              type="color"
              // Not black: the picker reports a change, and black over black is none.
              value={color ?? "#000001"}
              onChange={(event) => update({ color: event.currentTarget.value })}
              aria-label="Icon colour"
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>

          {/*
            The grid's Reset, in the grid's idiom: always present, disabled at
            the defaults, and it puts all three back at once.

            It was a clear-the-colour button that appeared only when a colour
            was set, which left two problems. A control that comes and goes
            moves the row it is in, and a native colour input has no "unset", so
            the page's own ink was a state you could leave and not get back to —
            and the same was true of a scrubbed size and stroke, which had no
            way back at all.

            `aria-label` rather than only a tooltip: a disabled button receives
            no pointer events, so the tooltip cannot open on it, and the label
            is what a screen reader still reads.
          */}
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  onClick={() => update(RESET_DEFAULTS)}
                  disabled={atDefaults}
                  aria-label="Reset size, stroke and colour"
                  className="disabled:pointer-events-none disabled:opacity-40"
                />
              }
            >
              <RotateCcw className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Reset to defaults</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Segmented aria-label="Format">
            {FORMATS.map((f) => (
              <SegmentedItem
                key={f.value}
                active={format === f.value}
                onClick={() => setFormat(f.value)}
              >
                {f.label}
              </SegmentedItem>
            ))}
          </Segmented>

          {/* Only on the two formats whose snippet has a command in it. */}
          {(format === "react" || format === "cli") && (
            <Segmented aria-label="Package manager">
              {PACKAGE_MANAGERS.map((m) => (
                <SegmentedItem
                  key={m.value}
                  active={pm === m.value}
                  onClick={() => setPm(m.value)}
                  className="px-2.5"
                >
                  {m.value}
                </SegmentedItem>
              ))}
            </Segmented>
          )}

          <div className="ml-auto flex items-center gap-2">
            <DownloadMenu
              name={icon.name}
              style={style}
              corners={corners}
              art={art}
              size={size}
              stroke={stroke}
              color={color}
              pm={pm}
              surface="page"
              buttonSize="icon-lg"
            />

            <Button size="lg" onClick={copy}>
              {copied ? (
                <Check data-icon="inline-start" />
              ) : (
                <Copy data-icon="inline-start" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>

        {/*
          Beside the drawing, the code takes exactly the height that is left, so
          the block ends level with the drawing and the facts end level with the
          true-size strip. It is taken out of the flow to do that: a longer
          snippet scrolls inside it, and changing tabs moves nothing.

          It had its own height between a floor and a ceiling until 20 Dec 2026,
          because the column beside it was twice as tall as three lines of SVG
          and filling that made a large empty panel. The facts take up the
          difference now. On a phone the old floor and ceiling still apply.
        */}
        <div className="md:relative md:min-h-40 md:flex-1">
          <pre className="max-h-[26rem] min-h-40 overflow-auto rounded-lg bg-muted p-4 text-[13px] leading-relaxed md:absolute md:inset-0 md:max-h-none md:min-h-0">
            <code>{code}</code>
          </pre>
        </div>

        <dl className="grid grid-cols-2 content-center gap-x-6 gap-y-3 rounded-lg bg-muted px-4 py-3 md:min-h-24 lg:flex lg:flex-wrap lg:items-center lg:justify-between">
          {facts}
        </dl>
      </div>
    </div>
  )
}
