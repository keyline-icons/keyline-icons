# Icon pipeline

Turns raw Figma exports into publishable icons, then checks them against the
variant architecture. No dependencies — plain Node ESM.

One exception, and it is an external tool rather than a package: `build-brand.mjs`
rasterises a vector, which plain Node cannot do, so it drives headless Chrome.
Nothing else here needs it, and it tells you where to point `CHROME` if it cannot
find one.

```bash
pnpm icons:build     # raw/ -> icons/
pnpm icons:lint      # check icons/
pnpm icons:react     # icons/stroke/ -> components/icons/index.tsx
pnpm icons:demos     # check the demo pages against icons/
pnpm readmes:check   # check the counts typed into the READMEs against icons/
pnpm readmes:fix     # rewrite those counts in place
pnpm icons:figma     # check the Figma file against raw/ (two steps, see below)
pnpm icons:ci        # sync checks, lint, demo and README checks, typecheck (for CI)
pnpm brand:build     # public/logo/logo.svg -> app/ icons
pnpm paper:build     # icons/ -> previews/paper/ (sheets for paper.design)
pnpm paper:import    # write those sheets into the paper.design file
pnpm paper:verify    # check the paper.design file against those sheets
```

`icons:figma` is the odd one out and is deliberately not in `icons:ci`: it needs
the Figma file, which CI does not have. Everything else here reads `icons/`, so
a defect that exists only in the design file passes every check — which is how
twelve `smartphone-<modifier>` fills once sat in Figma with their arrows and
ticks missing while the shipped SVGs were perfect. Since 29 Aug 2026 it is also
blind to the `Corners` axis the component sets now carry, so it cannot match
today's variant names until the sharp release teaches it the third property.
Run it after a drawing session:

`brand:check` sits out of `icons:ci` for the same reason, and the reason is
worth naming precisely: not that the check is unimportant, but that it cannot
answer the question CI is asking. It rasterises through headless Chrome, so its
output depends on the renderer as much as on the mark — two Chrome versions can
disagree by a pixel on identical input. In CI that reads as "the logo changed"
when nothing did, and a check that cries wolf gets switched off, after which
the real drift ships too. Run it after touching the logo.

```bash
pnpm icons:figma --emit          # prints a snippet
                                 # run it through the Figma plugin API, save the output
pnpm icons:figma digest.txt      # diff that against raw/
```

The set is past what one plugin return can carry, so the snippet works in
chunks. It stops short of the limit and ends with `#NEXT=<name>`; put that name
in its `AFTER`, run it again, and append each run to the same file until no
`#NEXT` comes back. A file that still ends in one is refused rather than
diffed, because a part-digest otherwise reports every icon it never reached as
deleted from Figma, which is the loudest possible way to say "keep pasting".

Both generators take `--check`, which writes nothing and exits non-zero if the
output would differ — `build.mjs --check` for `icons/`, `build-react.mjs --check`
for `components/icons/index.tsx`. The second matters because a stale generated
module fails silently: the old component is still exported, so `tsc` happily
checks the app against a module the set no longer backs.

```bash
pnpm icons:react:check
```

## Layout

```
raw/<style>/<name>.svg      Figma exports, untouched
icons/<style>/<name>.svg    generated — do not hand-edit
pipeline/
  lib/geom.mjs              path parsing, exact bboxes, closed-subpath detection
  lib/svg.mjs               SVG reader + normalizer
  build.mjs                 raw/ -> icons/
  lint.mjs                  geometry + coverage rules
  build-react.mjs           icons/stroke/ -> components/icons/index.tsx
  build-brand.mjs           public/logo/logo.svg -> app/ icons
  build-paper.mjs           icons/ -> previews/paper/ HTML sheets
  check-paper.mjs           check the Paper file against previews/paper/
  import-paper.mjs          write previews/paper/ into the Paper file
  build-community.mjs       icons/ -> previews/community/ carousel sheets
  check-search.mjs          the four searches agree, and are right
  check-versions.mjs        each package, and the MCP listing, names the version it ships as
  check-categories.mjs      every category label has an icon to draw it
```

`build-react` is a restatement, not a transform: it emits one component per
stroke SVG so app code can `import { Check } from "@/components/icons"`. Each
component spreads its own root attributes rather than a shared preset, because
some drawings in `icons/stroke/` carry no stroke of their own — `square-half`
and the other fraction sectors are solid by definition — and painting one on
would outline every knockout.

Styles are `stroke`, `two-tone`, `duotone`, `fill`, and each has a sharp twin
under `icons/sharp/<style>/`. Every name lives in all eight folders (the parity
rule, below): the folder is the disambiguator, so `square-arrow-down` is one
name with eight files, matching how other sets split styles by package.

## What `build` does

Figma exports carry attributes that must never ship. Each is removed for a reason:

| Removed | Why |
| --- | --- |
| `preserveAspectRatio="none"` | lets the icon **distort** when width and height differ |
| `overflow="visible"` | permits painting outside the viewBox |
| `style="display:block"` | presentation belongs to the consumer |
| `id="Vector"`, `id="Container"` | Figma layer names leaking into output |
| `<g>` wrappers | no semantic value |

It then rewrites every concrete paint to `currentColor`, hoists
`stroke` / `stroke-width` / `stroke-linecap` / `stroke-linejoin` onto the root,
and preserves `fill-opacity` and `stroke-opacity`, so two-tone and duotone keep
their muted layer.

Two details worth knowing:

- **`stroke-linejoin="round"` is added.** No Figma export carried it. Corners are
  currently hand-rounded with béziers, which works at stroke-width 2 but freezes
  the corner radius — a real join scales with stroke width, a drawn one doesn't.
  Declaring the join is what makes a `strokeWidth` prop safe to expose.
- **Fill-only shapes get an explicit `stroke="none"`.** Once the root carries a
  stroke, a shape that had none would otherwise inherit one. This is the
  two-tone plate, the duotone's grey body and the filled body of any mixed
  fill/stroke icon.
- **A path never carries `fill="none"`.** The root says it for the whole icon,
  and a colour set on the root is meant to reach the drawing:
  `<Star fill="currentColor" />` is a solid star. A path that says no for itself
  never hears it. The tools that write `raw/` add one and Figma never does, so
  which icons took a fill used to depend on which had been redrawn.
- **Shapes carrying both paints are split in two.** A two-tone drawn in Figma as
  one vector with a muted fill and a full-strength stroke ships as two paths:
  the plate, then the outline. They are different things that happen to share a
  contour, and a consumer cannot restyle or animate a tone that is not its own
  element. Rendering is unchanged — one element paints fill then stroke, and two
  adjacent elements do the same in the same order. It costs about 3% in bytes.
- **Neighbouring shapes that paint identically are merged.** Three bars drawn as
  three layers become one path with three subpaths, so output does not depend on
  whether anyone flattened in Figma. A shape *enclosing* another never merges
  (that is a container holding a glyph) and neither do overlapping fills (one
  winding rule across both would let them cancel).

## What `lint` checks

Geometry, measured from the path data — cubic extrema solved exactly, so a
rounded vertex is measured at the curve rather than at its endpoints or control
points:

| Rule | Severity | Checks |
| --- | --- | --- |
| `VIEWBOX` | error | exactly `0 0 24 24` |
| `COLOR` | error | no paint other than `currentColor` / `none` |
| `EXPORT` | error | no `preserveAspectRatio`, ids, groups, or unflattened primitives |
| `JOIN` | error | stroked icons declare `stroke-linejoin` |
| `LAYERS` | error | no shape carries both a fill and a stroke |
| `PADDING` | error | at least 1 unit of clearance on every side |
| `COVERAGE` | error | every name has all four styles in both corner treatments (below) |
| `SOLID` | error | the stroke style is drawn with stroke, not a filled silhouette (a drawing that is nothing but dots is exempt: a dot is filled at every size, so `more-*` has no stroke to carry) |
| `DUOTONE` | error | two-tone and duotone: two tones present, secondary at exactly 0.4 |
| `CONSISTENCY` | error | every style of an icon shares the stroke's bounds |
| `OPTICAL` | warn | the drawing sits at its optical shape's size; else true extent above the floor, box within the ceiling |
| `SPACING` | warn | 2 units of painted clearance between separate elements |
| `RADIUS` | warn | corner radii land on the set's ladder |
| `DOT` | warn | filled dots land on the dot ladder (below) |
| `CENTERING` | warn | opposing paddings equal; and, separately, within 1 unit |
| `ARC` | warn | `A` commands, whose bounds are approximated |

### Spacing

Measured between **painted** edges, not paths. A 2-unit stroke puts a unit of
ink either side of its own line, so two paths three units apart leave only one
unit of daylight. Distance is taken segment to segment — a straight edge is
stored as two endpoints, and sampling vertices alone would measure to the far
end of an edge instead of to the edge.

Gaps and overlaps are measured at different granularities, because they fail
differently:

- a **gap** under 2 units is wrong wherever it appears, so subpaths are compared
  individually. Whether three bars ship as three `<path>`s or one path with
  three subpaths is a grouping decision, and the daylight between them is the
  same either way.
- **overlapping ink** is only wrong between separate elements. Inside one
  element it is nearly always a deliberate join — an arrow's head meeting its
  own shaft — so per-subpath overlap just reports the drawing back at you.

Two pairs are skipped either way: outlines that cross (a composite, not two
neighbours) and a filled shape that wholly contains another (a muted plate is
a backdrop, not a neighbour). Only the tightest pair per icon is
reported — an icon that crowds in one place usually crowds in several, and
listing every pair buries the icon that needs redrawing.

### Corner radius

The set's ladder, in grid units:

```
0.5  small chamfers        1.5  tight corners        4  panels, brackets
1    inner insets          3    square containers    5  large rounded forms
```

This deliberately differs from the other set's guide, which specifies 2 for shapes of
8 units or more and 1 below. `4` and `3` account for over 700 of this set's
corners, so it is a house voice rather than drift, and the rule enforces the
ladder instead of the guide. What it catches is a corner landing *near* a ladder
value without hitting it — `3.92`, `4.14`, `0.57` — which is always a shape
nudged off the grid rather than a decision.

Only corners where two straight edges meet through a fillet are measured. A
curve arriving into a fillet is a dome or a lozenge, whose radius is the drawing
itself rather than a corner treatment. And an open run of exactly three
segments, a curve between two straight runs of at most a unit, is a sharp free
arc with its two stubs rather than a corner: a free arc end takes a unit of
tangent so its butt cap paints where the round cap's disc reached, and a lone
quarter arc between two such stubs would otherwise read as a corner of the
arc's own radius (`circle-progress-quarter` at 10). Closed rings are not
exempted, because the flats between `settings`' gear teeth are under a unit
and are real fillet edges.

**The ladder is not closed under the +1 an outline adds.** A muted plate or a
solid is the stroke drawing outlined by one unit, and outlining raises every
corner radius by one. So a shape that is itself on the ladder can still produce
a plate that is not: `git-connection`'s node box was a correct `1.5`, and its
plate came out at `2.5`. Pick from the radii whose successor is also on the
ladder — `0.5`, `1`, `2`, `3`, `4` — for anything that gains a filled style.
`1.5` and `5` are safe only on a shape that stays an outline.

The level-indicator family is the standing exception (2026-08-30): its filled
styles' inner solids are the stroke drawing's painted contour, and the
stroke's inner square corners are a shipped `1.5`, so the solids carry `2.5`
by arithmetic. The rule skips exactly that value on exactly those names
(`LEVEL` and `DASHED_LEVEL`, non-stroke styles) rather than widening the
ladder — a `2.5` anywhere else is still drift.

Two consequences worth knowing when reading a `RADIUS` report:

- the rule measures line-curve-line, so a fillet that *ends* a path is invisible
  to it. `git-fork`'s second elbow sat at `2.769` unreported while its first was
  flagged at `3.231`. Fixing only what is reported can leave one connector
  turning two different corners.
- an elbow has two radii, and they can disagree. Several git corners were
  elliptical — `3.34` by `3.03` — which is why they measured at values nobody
  would choose. Rebuild from the corner vertex at the target radius rather than
  nudging control points, or the arc stays elliptical at a tidier size.

### Dot size

The circle ladder, in painted diameter, and each size means a role rather than
being a free choice:

```
2  mark   punctuation on a glyph — an exclamation's period, the tittle of
          `info`, `signal`'s origin. One stroke width, so it reads as a
          thickening of the drawing's own line.
3  bead   a dot that is its own element — an ellipsis dot, `tag`'s eyelet,
          `lock`'s keyhole, a cart wheel too small to show a hole.
8  node   a dot as an object or a badge — a git node, `bell-dot`. Drawn as an
          r=3 ring: a solid 8 is a blob, and it is the 6-unit modifier box
          painted with the house stroke, which is where 8 comes from.
```

Both filled sizes are drawn as filled circles, and a filled circle paints its own
width — so the diameter *is* the measurement, with no stroke to add. Only those
two are enforced. A node is a stroked circle, and no measurement separates one
from a truck's wheel or a compass bezel, so a rule over them would fire on
drawings that are not dots at all.

**`2.67` is not a third size, it is a bead at its ceiling.** A bead packed into a
box is capped by its wall and neighbour gaps: for three in a row inside a
20-unit body, `A >= 6 + d/2` and `A <= 10 - d` collapse to `1.5d <= 4`, so
`d <= 8/3`. That is where the contained `more-*` dots sit. A box with different
walls caps at a different number, and that case wants an exemption written down
rather than a wider tolerance.

**The dice are that exemption.** They sat at `8/3` until 17 Sep 2026, when Zafar
asked for full beads of 3 and took the cost as an exception: three pips of 3 in
the 16 units inside the box leave four gaps of 1.75, so `PIP_GAP` holds the seven
`dice-*` to 1.75 instead of 2 (`dice-6-horizontal` keeps 2 between its rows).

**`house-percent` is the other.** Its two beads stand between a wall, the roof and
the floor with the slash between them, and 2 units to each of those caps them at
`d <= 2.89`. They are drawn at 2.8, and `DOT_CAP` holds that one name to it.

Above 4 units a filled circle is a drawn object — `map-pin`'s knocked-out hole,
`circle-user`'s head, a petal — and answers to its drawing, not to this ladder.

One consequence worth knowing: a dot drawn as a *stroked hairline circle* paints
solid, and paints two units wider than its path. That is how `lock`'s keyhole and
`shopping-cart`'s wheels shipped at 4 across while measuring r=1, and neither the
`SOLID` rule nor a scan of filled subpaths could see them. If a dot measures off
the ladder by exactly 2, suspect the construction before the size.

### Optical size

A drawing is sized by the **shape it reads as**, not by the box it happens to
occupy. A disc has to run wider than a square to carry the same weight, because
its corners are missing — so the classes carry different sizes:

```
circle      22 x 22          square    20 x 20
horizontal  22 x 18          vertical  18 x 22
  narrow    22 x 16            narrow  16 x 22
```

These are measurements, not preferences: 93 of 97 round forms already sat at 22
and 86 of 94 boxes at 20. The circle-to-square ratio, 22/20 = 1.10, is the
standard optical compensation for a disc against a box — so the set was already
doing this by habit.

**Only the long axis is enforced on the rectangles.** Their short axis is where
an object's own proportion legitimately lives, and the envelope guidance already
governs it: go past 3 units of padding only when the object is honestly narrow.
The **narrow** row is that permission written down — 22x16 for objects narrower
than the house rectangle. It exists because forcing the alternative was worse: at
18 wide a phone takes exactly `file`'s ink box and reads as a tablet. `NARROW`
lists the fifteen drawings allowed it.

**Classification is by corner reach** — how far the box's corners sit from the
nearest ink. Fullness cannot do the job, because a drawing of four corner
brackets empties its box exactly as a disc does. Corner reach is cleanly bimodal
across the set: 104 icons at 1.5–2.0, which is what a rounded square's r=4 ink
corner leaves, and 129 at 4.5–5.0, which is `r(√2 − 1)` for a disc of r=11.
Nothing legitimate falls between, so the thresholds are the measurement rather
than a judgement.

A drawing that reads as **none** of the four — a diagonal, a loose arrangement of
strokes — falls back to the floor-and-ceiling band below, which is all a bounding
box can say about it.

The floor measures the drawing's **true extent** — the largest distance between
any two points — because that is how big a glyph reads. A diagonal arrow drawn
at 14x14 spans 19 units along its own axis, and diagonal glyphs are deliberately
drawn smaller so they do not look oversized next to axis-aligned ones. Measuring
their bounding box punishes exactly that compensation.

**A sharp drawing may span `2 × (1 − 0.414)` less than the floor asks.** A
sharp diagonal free end is cut back so its butt corners land on the round cap's
box, which puts its chisel face 0.586 short of where the disc's tip reached
along the arm; a drawing read along its diagonal, `x`, spans 1.17 less than its
rounded sibling while painting exactly the same box. The floor measures the
hull, so it allows that much on sharp and no more.

The ceiling still measures the bounding box, since overflowing the canvas is a
question about the box rather than about how the glyph reads.

`SIZE_KNOWN` holds the drawings that classify into a shape and are deliberately
not at its size, grouped by reason: compact marks (a caret is punctuation, not an
object, `double-check` sits on half-units so its odd 21 still centres, and
`question` is drawn 10 x 16 with the other marks rather than the 22 its narrow
box asks for), the
media controls (sized as a set against each other — `play` is not among them, it
grew to 18 x 22 and is on-system), diagram glyphs (a git node is sized by what it
contains), the two drawings with proportions the ladder cannot hold (`bell` and
`paperclip`), the four diagonal arrows (the classifier reads a corner-to-corner
shaft as a box; the spread floor is what really governs them, and their hull of
19.0 clears it), `repeat` and `repeat-1` (read as a circle only because they are
180-degree symmetric, so both pairs of corners agree and `hi - lo` falls under
the test's 1.5; `refresh-cw` and `rotate-cw` are the same idea drawn as a real
circle at the same 20 x 20 and escape only because an arrowhead fills one
corner — so the family, `shuffle` included, is what sets the size), `mouse`
(his capsule at 12 by 18 on the path, 14 by 20 painted, which he asked back for
on 17 Sep 2026 after it had been run to 22 for this rule), and four
answered objects — `credit-card` is honestly shallower
than a square, `octagon-alert` covers ~360 units at 20 against a
disc's ~380 at 22 and would be far too heavy at 22, `user` is a head of 8 over
shoulders 16 wide and 10 tall (20 since 26 Nov 2026), its width set by the
dome, and `settings` cannot be scaled at all: its 16 tooth fillets are
absolute tokens, so growing the gear is a redraw rather than a resize.
`flower` sets six petals on an equilateral hexagon, so it keeps the plain
`hexagon`'s proportion: 22 tall makes it 20 wide, and 22 wide would stand it
past the canvas.

### Chevrons are exempt from the optical floor

Every `chevron-*` icon is one repeated unit, so the unit has to be sized by the
tightest arrangement it appears in. That is `chevrons-up-down`, where two units
point away from each other. Above about 12 units wide their ends close up and
the pair stops reading as two chevrons — it reads as a diamond.

The floor wants more than that. A chevron has no depth to borrow from, so its
true extent is just its width, and clearing 15.5 would need a unit 13.5 wide —
comfortably inside the range that produces the diamond. The family uses 12 and
takes the warning.

### Punctuation is exempt from the optical floor

`PUNCTUATION` (`accent-grave`, `comma`) is drawn at the size it sits at beside
text, the compact marks' size. Run to the 15.5 floor each becomes a different
mark: a comma or a backtick 16 tall reads as a quote. Ladder dots are lifted
from the floor the same way.

### CENTERING has two tiers, and the strict one is the real standard

The 1-unit tier is the old one, and on its own it was misleading: it exists so
that a glyph whose extent is genuinely odd can park its spare unit somewhere,
and it kept getting read as a unit of licence for any placement. The `map-pin`
compounds shipped 2 units of padding on the left against 1 on the right, at a
skew of exactly 1, and the build stayed silent.

So the strict tier asks for what the set actually does — **opposing paddings
equal, no allowance**. Measured over 381 icons, only 19 fail it, and they are
listed by name in `SKEW_KNOWN` rather than covered by a threshold, so nothing
new joins them by accident. `bell-*` is answered there (a narrow body that
cannot reach its own ink corner); the rest are silenced pending a decision, not
blessed. `user-*` sat there at 3 over 2 until 26 Nov 2026: head 8, gap 2 and
shoulders 9 made an odd 19, so the shoulders went to 10 in the base, every
compound took the base, and the family left the list centred.

An odd extent is not a defence. 21 units centres perfectly well if the drawing
sits on half-units, and where it genuinely cannot, the extent is the thing to
fix — see *A linter threshold is a floor, not a target* in the skill.

The tolerance is 0.05 rather than `EPS`, because `plus` sits 0.01 out on a known
rounding artefact and fillet tangent points quantise at a similar scale. A real
placement error is a whole unit, so nothing is missed in between.

### Nothing measures where a glyph sits inside its container

`CENTERING` reads the whole icon's bounding box, and a container is centred by
construction, so the drawing inside it can sit anywhere and the build stays
green. `play` sat 0.22 to the left in all six of its contained variants and
nothing said so; it took someone looking at the six tiles side by side.

Centring it by the box did not settle it for the circle. A right-pointing
triangle carries its mass on the flat edge and tapers to a point: its centroid
is at 10.6 where its box centre is 12, so box-centred in a ring it still reads
left-heavy. `circle-play` ships **half a unit right of centre**, a number set by
eye, and so does `circle-play-off`.

A square says the opposite. Its walls are straight and parallel to the play's
own flat edge, so the two gaps are compared directly and the half unit reads as
a mistake. `square-play` shipped that way until 3.7.0, 3.96 against the left
wall and 2.96 against the right, beside a `gallery-play` centred by its box, and
the pair side by side is what gave it away. `square-play` and `square-play-off`
are now **centred by the box** in all eight variants, middle at 12.

So the half unit belongs to the circle. `house-play` and `home-play` still carry
it too, undecided. In the circle it is deliberate, invisible to the linter, and
exactly the kind of thing a later tidy-up would undo.

### An open container is exempt from CONSISTENCY and CENTERING

`navigation` has a frame that is open in the outline — an arc that stops short
of the bottom. The gap is the drawing rather than a shape left unfinished, and
both `circle-` and `square-` forms are affected. (`cursor-gauge` was the other
one; it was the same icon under a second name and has been folded into this.)

Two rules read that gap as a defect, because both infer the drawing's extent
from its bounding box:

- `CONSISTENCY` assumes a fill is the outline filled to its own edge, and that
  holds only when the outline already encloses the shape. A solid built from an
  open arc has to close it, so it covers more ground than the outline does.
- `CENTERING` measures padding on all four sides. On the open side the box stops
  where the outline stops rather than where the container would be, so it
  reports the gap as a glyph pushed to one side. `circle-navigation` leaves 1
  unit above and 3 below, yet reads as centred, because the eye completes the
  arc where the box cannot.

Matched on an explicit list of names, so nothing else inherits either exemption
by accident. The failures the rules exist to catch — a *smaller* fill, a glyph
genuinely shoved into a corner — are unaffected.

### Level indicators are exempt from three rules

`circle-full/half/quarter/three-quarter`, their `square-` counterparts,
`signal-low/medium/high`, `tally-1` to `tally-4` and the chevron levels
`chevrons-up-1`, `-2` and `chevrons-down-1`, `-2` exist to show a *partial*
state. The tallies keep `tally-5`'s strokes where they stand and count from the
left; centred, `tally-1` would be `pipe` and `tally-2` two bars. `circle-quarter`'s
outline is a 7x7 wedge in one corner and its solid is the whole disc; that is
the icon, not a mistake. Three rules assume a glyph fills its canvas and that
every style covers the same ground, so they are skipped for these:

| Rule | Why it would fire |
| --- | --- |
| `CONSISTENCY` | the solid legitimately covers far more than the outline |
| `CENTERING` | a partial state is meant to sit off to one side |
| `OPTICAL` | a quarter is meant to be a quarter of the size |

Everything else still applies. They are held to the same paint, padding,
spacing and coverage rules as any other icon, and the exemption is matched on
an explicit list of names rather than inferred, so a new icon cannot fall into
it by accident.

### Centering

This measures the bounding box, but the design guide asks for centring by visual
weight — so it is an approximation and carries a full unit of slack. On a 24
grid with integer coordinates, a glyph whose total extent is odd cannot sit
centred and the spare unit has to fall on one side. Only offsets beyond a unit
mean the glyph is genuinely pushed to one side.

## The coverage rule

Every name ships all four styles in both corners. That is the parity rule,
settled for 1.0.0: every name owes every style, "even at the cost of
duplicating the same icon in the same color and same shape". The Figma sets
hold all eight variants, so `raw/` exports them and no cell of `icons/` is
empty. What is still measured, never chosen, is which styles are *drawn* and
which are the agreed fallback:

> A drawn filled style needs a face the stroke closes. A face comes from
> either the glyph enclosing area, or from a square/circle container.

```
open glyph   + no container   ->  stroke drawn, the other three fall back
open glyph   + square/circle  ->  all four drawn: the container is the face
closed glyph + no container   ->  all four drawn
closed glyph + square/circle  ->  all four drawn
```

An open glyph's fallbacks:

- **Fill** is a copy of the stroke.
- **Two-tone** and **duotone** grey one part and leave the rest at full
  strength. A muted tone needs no face: a *stroke* at 0.4 works as well as a
  fill, and `DUOTONE` counts `stroke-opacity` alongside `fill-opacity` for
  exactly that reason. `signal-low` and `signal-medium` grey the bars above the
  current level; the 16 `*-dashed-panel` icons grey the panel and leave the
  arrow at full strength, which suits a shape that already reads as a boundary.
  `cursor-dashed-panel` is the exception in that family: its glyph *is*
  fillable, so its filled styles are drawn.
- A drawing with no second part to grey (`x`, `percent`, `more-*`) ships its
  two-tone and duotone as the stroke drawing too.

Fillability is **measured, never guessed from the name**: `enclosesArea` in
`lib/geom.mjs` asks whether any closed subpath of the outline encloses 8 square
units or more. The threshold ignores incidental closed dots, a lock's keyhole or
an alert's period, which are closed but are not what makes a glyph fillable. It
misses a face closed by another of the drawing's own strokes rather than by a
closed subpath: `flag`'s pole is its left edge, `plane`'s silhouette is shut by
its fuselage, a `book`'s spine rolls through its own starting point, and
`buildings` runs its ground line twice. Those are closed, and their filled
styles are drawn.

This distinction is easy to get wrong by eye. `bar-chart` is
`M4 9V22M12 2V22M20 16V22`: three open strokes with no interior. It *looks*
fillable; it isn't. So its fill is its stroke, its two-tone and duotone grey
two of the bars, and the containered `square-bar-chart` and `circle-bar-chart`
carry the drawn filled styles. `triangle-alert`, by contrast, closes around a
real interior, so all four of its styles are drawn.

`COVERAGE` enforces the parity half: an error when a name is missing any style,
or a whole corner treatment, whatever its shape. Which styles are drawn and
which are copies is the drawing's half, and is not linted: read it off the
measure above.

### A compound measures open, and its base decides

Measuring the outline has one blind spot, and the modifier convention causes it.
A compound cuts a gap in the base rather than stacking on top, so the base's
outline stops being closed. `smartphone` is a closed rounded rect;
`smartphone-check` is the same phone with its bottom-right corner opened for the
tick, and no subpath closes. Measured literally it is an open-stroke glyph,
although its fill paints a 195-unit region.

Read a compound's fillability off its base, by suffix only, so a container
prefix never grants it: `smartphone-check` draws its filled styles because
`smartphone` does, and `bar-chart-down` falls back because `bar-chart` is three
open strokes. The linter made this lookup while it still flagged a fill on an
open glyph; parity dropped that flag, and the lookup went with it.

### A counter is not a fillable body

`at`'s bowl encloses 50 square units, so `enclosesArea` is right that the glyph
closes. What it closes around is the counter of a letterform-derived mark, which
is white by definition. Fill it and the @ becomes a ring with a blob in it;
mute it and the blob reads as a highlight rather than a second tone, because
there is no second *part* to tone against. Both were drawn and both were
rejected on sight, so `at`, `percent` and `heading-6` take the open glyph's
fallback: their fill is the stroke drawing, and their two-tone and duotone
follow the open glyph's rule above. The linter used to excuse their filled
styles by name (`COUNTER`); parity asks every name for every style, so this
paragraph is now the record of the decision.

Read it narrowly. It is the distinction the set already makes for `question`
and the other marks, which simply have no closed counter to expose it; it is not
a waiver for objects. A body that encloses a region still has its filled styles
drawn, and every other rule still applies to `at`.

### A dashed level indicator's fill is its stroke

`circle-half`'s stroke variant is a *solid* wedge, not an outline, because a
progress indicator has to show a filled portion to read as progress. So the
styles do not vary the glyph at all, they vary what sits behind it: stroke has
nothing, two-tone and duotone mute a disc, fill draws the ring.

A dashed container is a stroke by definition, so it is already present and
unmuted in the stroke variant. A fill adds nothing and lands byte-for-byte
identical, and since parity `circle-dashed-*` and `square-dashed-*` ship it
anyway, as that copy. `circle-dashed-check` arrived at the same shape.

`COVERAGE` asks them for the fill like any other name; `DASHED_LEVEL` now only
lets their filled styles' inner solids carry 2.5 (*Corner radius*, above).

A useful consequence: since the wedge stays solid it also stays the same size,
and every dashed level reuses its solid sibling's path unchanged. An outlined
wedge would have cleared the ring by only 1 instead of 2 — the outline puts a
unit of ink outside the path — and would have had to shrink to fit.

## Settled decisions

Recorded 8 Aug 2026. These are what the linter enforces — change the rule here
and in `lint.mjs` together, never one alone.

**Every icon comes in all four styles.** The founding answer was no, with
obligation derived from geometry; the parity rule reversed it at 1.0.0, and
geometry now decides which styles are drawn rather than which exist (the
coverage rule above). A container is still never the route to a fill:
`smartphone` and `lock` carry their filled styles directly and have no
container, and `cursor` carries its own as well as shipping `circle-cursor` and
`square-cursor`.

**Containers apply only to simple glyphs.** No `square-user-check`. Wrapping an
already-compound icon crowds the 24-unit grid: the modifier would have to shrink
below what a 2px stroke can render legibly. Compounds carry the four styles
directly. The other set takes the same position.

**The muted tone is `0.4`**, in two-tone and duotone alike. Raised from `0.2`,
where the muted layer was too faint on light backgrounds to read as a second
tone, which is what made the all-muted drawings of the time look like a disabled
state. Enforced by `SECONDARY_OPACITY` in `lint.mjs`; a stale `0.2` export now
fails the build.

**Two-tone is the outline drawing plus a muted fill behind it** (it was called
duotone until 0.9.0). Never the solid at reduced opacity, and the outline stays
at full strength. `lock` was already the correct model; `user` and `circle` were
not. **Duotone**, from 1.0.0, has no outline: a grey body and black detail,
decided per icon.

**Modifiers sit in a fixed place.** A compound is a base glyph plus a small
modifier (`user-check`, `user-lock`), and the modifier takes one fixed place
per family, usually the bottom-right corner, at a fixed size, defined once in
the Figma component so it cannot drift. Where it overlaps the base, cut a knockout gap equal to the stroke width
rather than stacking — the solid `circle-user` already does this with
`fill-rule="evenodd"`.

> Not linted. The placement was left a drawing convention until compounds
> existed in every style to test a check against; they have since 1.0.0, and
> no check has been written yet.

## What `check-demos` checks

The demo pages under `app/demo/` name the glyphs they draw as literal arrays in
`lib/*-demo.ts` — `MOBILE_ICON_NAMES` — and type their screen
data against that union. TypeScript therefore already guarantees every *use*
site matches the list. It cannot know whether the list matches `icons/`, because
those are strings resolved against the filesystem when the page renders.

That gap is exactly what a rename opens, and it has already bitten once:
`circle-trending-up-2` became `circle-trending-2-up` in the set and the demo
kept the old name, taking down `/demo/mobile`.

| | |
|---|---|
| `UNKNOWN` | the name is not in the set. `pickMobileIcons` throws on this, so the page 500s — loud, but only once someone opens it |
| `NOSTROKE` | the name exists but has no stroke drawing |
| `NOTCONST` | the list lost its `as const`, so the screen data silently stopped being checked against it |

## What `check-readmes` checks

Eleven numbers, spread across `README.md` and `packages/react/README.md`: the
icon count, the three per-style counts, the SVG total and the two container
counts, plus the four the React package repeats.

They are the only counts in the project that are *prose*. The site calls
`loadIcons()` per request, the Figma cover and the paper sheets are generated,
and the Figma file has `check-figma`. A README has none of that, so it sat at
414 icons and 1,059 SVGs while the set grew past 500. Nothing failed and nothing
warned; the first line of the repo's front page was simply wrong.

Two things about how it is written:

- **It matches the sentence, not the digits.** Each claim is a regex with one
  capture group around the number, so a reworded line reports `MISSING` rather
  than quietly ceasing to be checked. That failure is not fixable by `--fix` and
  is not meant to be: the pattern has to follow the new wording.
- **`--fix` substitutes digits and touches nothing else.** It also keeps the
  formatting it found, so `1,286 SVGs` stays comma'd and a bare table cell stays
  bare. A generated README would invite someone to correct a stale number by
  rewriting the paragraph around it; this cannot.

Adding a claim is one row in `CLAIMS`.

## What `check-figma` checks

Every variant is reduced to a **segment-set signature** on both sides, and the
two are diffed. Every segment the geometry draws — with its Bezier controls — is
written in one canonical spelling, bucketed by paint, deduplicated, sorted and
hashed.

| | |
|---|---|
| the signature differs | **real.** The two are not the same drawing |
| a stroke is not `CENTER`-aligned | **real.** SVG strokes are always centred, so anything else renders in Figma differently from what ships — and on an *open* subpath `INSIDE` renders as nothing at all |
| a variant is missing | **real.** One side has a style the other does not |

Bounds are still reported, but only inside the message, so a hit reads as
something rather than a bare "differs".

This replaced a digest of layer count, subpath count and painted bounds. That
digest passed **176 drifted variants**, because all three can hold still while
the drawing moves. `git-check`'s duotone stored its ring at r=4 — the *plate's*
radius — instead of the r=3 centreline: same outer bounds as the plate beside it,
same counts, but painted the ring overshot the plate and the stem's cap landed
inside the muted fill as a black notch. `git-commit-horizontal`'s duotone still
had both side bars in its geometry and rendered neither, because the layer
carried `strokeAlign: INSIDE`.

A signature over the geometry has to ignore the four ways Figma and `raw/`
disagree without meaning anything. Each of these cost a false-positive round:

- **Direction.** Figma may store a segment end-to-start. Canonical spelling.
- **Grouping.** Figma's vector network splits polylines at shared vertices, and
  `build` merges sibling layers. Segments pool per paint bucket, not per subpath
  or per layer.
- **Float32.** Figma stores `11.995` as `11.994999885`. Rounding to 0.1 lands
  both on one value; 0.01 does not, because they straddle a boundary.
- **Duplicates.** `raw/` often closes a shape with `V<y>Z`, a run back to the
  start that Figma leaves to `Z`. A set that ignores duplicates reconciles them.

Paint buckets are keyed by what is painted, not how it is layered, which is what
absorbs the `<path fill stroke>` vs two-stacked-layers disagreement: a path
carrying both contributes to both buckets.

What it deliberately does *not* ignore is connectivity. An earlier attempt
compared bare point sets and gave all four of `file-arrow-{up,down,left,right}`
the same signature — same four vertices, different joins — so an arrow pointing
the wrong way would have sailed through.

One measurement trap is baked in: the Figma side takes bounds from
`absoluteRenderBounds`, not from `x`/`width` plus half a stroke. The latter
assumes every stroke is centre-aligned, which is exactly the property this file
lost once and no longer guarantees on its own.

`NOSTROKE` is the one nothing else catches. `PhoneIcon` resolves
art as `art[style] ?? art.stroke` and render `null` when that misses too, so an
icon with no stroke does not fail — it disappears. Stroke being the base of
every icon is what makes it a safe fallback, and what makes its absence a bug
rather than a gap.

Because a rename is the expected cause, a failure reports the likely new name:
same tokens in a different order first, then the longest shared prefix.

New demos are picked up automatically — any `export const <X>_ICON_NAMES` under
`lib/` is checked, so this does not need editing when a page is added.

## What `build-paper` emits

The set as HTML, for paper.design. One sheet per catalogue section, plus a
manifest, under `previews/paper/`.

```bash
pnpm paper:build
pnpm paper:check     # in icons:ci, so a redrawn icon fails here
```

Paper's canvas is HTML and CSS rather than a scene graph, and the only write its
MCP server exposes is `write_html`, so the unit it imports is a document. There
is no "import 1,231 SVGs" call to aim at; a sheet of inline drawings is what the
tool accepts, which is why this is a generator rather than a pointer at
`icons/`.

Three things about the output are decisions rather than defaults:

- **The sheets are fragments with every rule inline**, no doctype and no
  `<style>` block. `write_html` places a fragment into a node and parses inline
  styles only: the first import that carried a stylesheet arrived as a single
  unstyled column, with the drawings themselves perfect, so nothing about the
  result named the CSS as the cause. A browser wraps a fragment on its own, so
  they still open locally for review.
- **The card is Figma's card, measured rather than designed.** 742 wide, 28 of
  padding, a 14 corner; a header with the counts pushed right, the category's
  `blurb` from `lib/icon-taxonomy.ts`, the legend, a hairline, the column
  headings, then rows. Rows are 38 tall on a 10 corner, striped `#f5f5f5` on the
  even ones. The ink is `#111111`, which is Figma's rather than the site's
  `#0a0a0a`. All of it was read out of the catalogue cards themselves: the two
  surfaces are meant to be indistinguishable and only one of them gets to
  decide.
- **A row is a name, and it draws the matrix.** The name and its badge on the
  left, a spacer, then `Regular` and `Sharp`, each four 24px cells in stroke,
  two-tone, duotone, fill order: eight cells, 6 apart within a group and 28
  between the groups. A heading is exactly as wide as its own group, four cells
  and three gaps (114), because `GROUP_WIDTH` counts `STYLES`. So `arrow-down`, `square-arrow-down` and
  `circle-arrow-down` are three rows rather than one row of twenty-four
  drawings, and the card's header counts both: sets as `icons`, rows as `names`.
- **A cell a name does not own is drawn empty**, rather than dropped, which
  would slide the later columns left and stop the eight reading as a grid.
  Since parity every name owns all eight, so a hole anywhere on a board is a
  defect the board makes visible.
- **The layer name carries the treatment.** `arrow-down stroke` for a rounded
  drawing and `arrow-down stroke sharp` for its sharp sibling. `check-paper`
  compares those strings against the file position for position, and two layers
  called the same thing on one board would make a swapped pair unreportable.
- **One card per category**, cut into parts only for the wire. The first part
  carries the card and an empty rows container; the rest are bare rows the
  importer appends into that container, so the board holds one card however many
  calls built it.
- **The artboard behind a card must be transparent**, and `create_artboard`
  ignores that and paints white. It has to be set again with `update_styles`
  afterwards or the card reads as rounded on top and square at the bottom, since
  an opaque board is a square rectangle filling the corners back in.

## What `check-paper` checks

`paper:check` proves the sheets match `icons/`. It says nothing about the file
they were written into, and that is where the drift lives: an artboard is
written once and then sits there while the set moves under it. A board of 48
icons against a sheet of 51 looks exactly like a board that is up to date.

```bash
pnpm paper:verify              # needs Paper Desktop open with the file
pnpm paper:verify --json
```

Not in `icons:ci`, for the reason `icons:figma` and `brand:check` are not: it
needs an application CI does not have. Unlike `icons:figma` it is one step
rather than two, because Paper's MCP server is local HTTP with no auth, so the
script talks to it directly instead of emitting a snippet to paste.

**It checks every file the set is in, which is two.** `SET_PAPER_FILES` in
`lib/site-chrome.ts` names them and says where each one starts; the set outgrew
one Paper file, whose ceiling is on the file rather than on a page.
`pipeline/lib/paper-files.mjs` turns that into a board-to-file answer, and every
board is looked for in both files and then judged on whether it turned up in
the right one. `--file <id>` narrows the run to one file and `PAPER_MCP`
overrides the endpoint.

Seven findings, and the distinction between them is the useful part:

| | |
| --- | --- |
| `MISSING` | a sheet's artboard is in neither file |
| `STRAY` | the board is in the other file, or in both |
| `ORPHAN` | an artboard no sheet builds |
| `STALE` | the board holds a different number of drawings than its sheet |
| `DRIFT` | same count, different icons, reported with the first disagreement |
| `UNNAMED` | written but never named, so every layer still reads `SVG` |
| `UNREADABLE` | the tree summary came back partial, so nothing can be concluded |

**What it cannot see is the drawings.** Paper will not hand geometry back:
`get_jsx` returns the layout with the paths stripped, and `export` answers a
node with an empty list. So this compares composition and names, which catches
an icon added, removed, renamed, a category re-split and a board built from an
older sheet, but not a drawing redrawn under the same name in the same place.
That is a real hole and it is better stated than papered over: `icons:figma`
compares geometry, this compares inventory.

Categories come from `lib/icon-taxonomy.ts`, parsed rather than copied, and the
parse asserts it read a pattern for every label. Without that check a regex
written across two lines hands its whole category to `Other`, which looks like a
grouping decision rather than a broken read. `paper-files.mjs` reads
`lib/site-chrome.ts` the same way and asserts the same kind of thing, with one
extra trap: a comment stripper that treats every `//` as a comment takes each
URL in that array down to `https:`.

**A `STRAY` is two steps and only the first is an import.** Write the board into
the file it belongs in with `--create`, then delete the copy it left behind by
hand. Neither script deletes a board on a name match, for the same reason
neither touches an `ORPHAN`: a name is not evidence about what is in a board.

## What `import-paper` writes

The other half of the Paper loop: `paper:build` writes the sheets, this writes
them into the file.

```bash
pnpm paper:import              # the boards that are behind, and only those
pnpm paper:import --dry-run    # name them without writing
pnpm paper:import --all
pnpm paper:import --board Media --board Files
pnpm paper:import --changed HEAD
```

It was a person following a recipe until 24 Aug 2026, and the reason it is a
script now is worth stating plainly, because the shape of the problem argues the
other way: Paper is a desktop app, so a session concludes it cannot be reached
and writes a warning instead. It can. Paper Desktop is a local HTTP server on
`127.0.0.1:29979` with no auth, which is how `check-paper.mjs` has always talked
to it, and the import is four tool calls per board.

**Which boards it writes is a union of two questions, because neither answers
the other.** `check-paper`'s findings say what the *file* is missing, which
catches a board never imported, imported from an older sheet, or half-renamed,
including drift this commit had nothing to do with. But that comparison is
composition only, so a drawing redrawn under the same name in the same place is
invisible to it, and a redraw commit is exactly that. `--changed <rev>` adds the
boards whose sheets the commit touched. Re-importing a board that was already
current costs a few seconds and nothing else: the write is a replace.

**It will not create a board that is not in the file.** `--create` does, and
warns, because nothing in the repo records where a board sits on the canvas, so
a created one lands at the origin on whatever page is active and someone has to
place it. That is a decision rather than a step.

The traps are the ones `previews/paper/manifest.json` lists, now in code:

- **Replace the artboard's child, never the artboard.** Deleting it loses the
  canvas position, and nothing here records it.
- **The replace mints a new node**, so the card has to be read again before its
  rows container can be found for parts 2 and up.
- **`update_styles` takes `nodeIds` plural and `rename_nodes` takes `nodeId`
  singular**, and each answers the other's shape with a schema complaint inside
  a *successful* result. Only a caller that reads `isError` sees it; one that
  does not reports a write that never happened as done.
- **Drawings arrive named `SVG`**, after their type, and are renamed from the
  sheet in document order. Match `component === "SVG"` exactly: the nested paths
  come back as `SVGVisualElement`, and a loose filter finds 18 candidates on a
  sheet with 7 drawings.

Exit codes carry the distinction `ship` needs: 2 means Paper was not listening,
which is a step waiting on an app rather than a failure, and 1 means an import
was attempted and went wrong.

## Adding icons

1. In Figma, select the **Components** page and Export → SVG.
2. Drop the result into `raw/`.
3. `pnpm icons:lint` and fix what it reports.
4. `pnpm ship -m "Draw sun"`

`ship` does the rest: every generator, the checks, the commit, and then the icon
dates and the Paper boards folded into it. If Paper Desktop is open it writes the
changed boards into the file too and verifies them; if it is not, it says so and
the step waits. Step 3 is separate only because a drawing that fails the linter
should be fixed before it is committed, not after.

Figma is the one surface `ship` can only talk about. Writing drawings into the
file is the plugin API, and the REST API will not carry a vector, so a commit
that touches `raw/` ends with a warning that Figma is behind and the command
that proves it.

Figma exports component-set variants as one folder per set, with the variant
properties as the filename:

```
raw/arrow-down/Container=regular, Style=stroke.svg   ->  icons/stroke/arrow-down.svg
raw/arrow-down/Container=square, Style=fill.svg      ->  icons/fill/square-arrow-down.svg
raw/arrow-down/Container=circle, Style=duotone.svg   ->  icons/duotone/circle-arrow-down.svg
```

The build reads the icon name from the folder and the container/style from the
filename, so there is no renaming step. Hand-authored icons can still go
straight into `raw/<style>/<name>.svg`; defining the same icon in both layouts
fails the build rather than letting one silently win.

The component sets have carried a third property, `Corners`, since 29 Aug 2026,
and the build reads it: `Container=…, Style=…, Corners=….svg`, with the
property optional so a set drawn before the axis still lands. Sharp goes to
`icons/sharp/<style>/<name>.svg` — its own namespace rather than a suffix on
the name, so every rounded import that predates the axis still resolves and
`[element]-[modifier]` goes on meaning what it says.

This paragraph used to say the pipeline did not parse the property and to
strip `, Corners=regular` from every filename by hand, which was true for four
days and is a renaming step nobody needs now.

> Export from the Components page, not the catalogue. The catalogue's frames
> carry no style information — that is what the component sets encode.

## Cutting a release

Nothing in the pipeline does this. `ship` deliberately stops at the commit, so
the steps below are the only record of the order, and the order is the whole
difficulty.

**The version is not typed anywhere.** `build-history.mjs` reads it from
`packages/react/package.json`, and takes the release *date* from the git tag. So
a release is a tag plus a rebuild, and bumping the React package is what decides
what the next version is called.

**Any new icon moves the second number.** 0.3.0 plus 44 new drawings is 0.4.0,
never 0.3.1; the third number is only for a release that adds no icons. The tag
list is not precedent for this — 0.1.1 through 0.1.4 each carried new drawings
and should have moved the second number, which is a mistake this file is
recording rather than repeating. `lib/icon-history.json`'s `unreleased.names`
answers it: non-empty means the second number moves.

**After x.9 comes the next whole number.** 0.9.0 was followed by 1.0.0, 2.9.0 by
3.0.0 and 3.9.2 by 4.0.0. The second number never reaches ten. 4.0.0 first went
out as 3.10.0, on 22 Dec 2026, and had to be reissued on every surface the same
night, and npm keeps a number for good, so `check-versions.mjs` refuses one like
it before anything is tagged.

```bash
git checkout main && git pull
git tag v0.1.1 && git push origin v0.1.1
# move the note: lib/icon-release-notes.json, "unreleased" -> "0.1.1"
pnpm history:build          # releasedVersion and releasedAt, off the new tag
pnpm paper:build            # the boards are dated by the release
pnpm icons:ci
```

Then commit `lib/icon-history.json` and `previews/paper/`, run
`pnpm paper:import` with the file open, and confirm with `pnpm paper:verify`.

**Sections are keyed by version already.** `lib/icon-release-topics.json` splits
an entry into titled shelves of new drawings plus one `Redrawn` section holding
shelves of redraws, and every surface prints them in place of the note, section
by section. Each gets an `anchor` the site links its title to. It is
keyed by the version the work ships as, like `lib/icon-release-order.json`, so it
needs nothing at the tag. A name no section claims is appended and reported.

**The note does not graduate on its own, and nothing fails when it doesn't.**
`lib/icon-release-notes.json` is hand-written and keyed by version, with an
`unreleased` key for work that has no version yet. Tagging does not move it, so
`history:build` reads a release with no note and an unreleased block that still
has one. Re-key the string to the version — the text does not change, and
graduating it is not editing a published entry, it is giving it the version it
turned out to be.

The reason this needs writing down is that every changelog surface is generated,
so the mistake renders perfectly. v0.3.0 was published announcing nothing but a
redraw count, under a heading nobody reads twice, while an otherwise-empty
"Unreleased" block below it carried the sharp announcement and its thirty-drawing
preview. The page, the board and `history:check` were all green.

**Anything hung off the note's presence has to hang off the version instead.**
The changelog's sharp preview was gated on `unreleased.note`, so it vanished
with the block the moment the tag existed; it is pinned to `SHARP_RELEASE` in
`lib/changelog.ts` now, and stays on that entry for good, because a changelog
only grows and the release that announced a thing goes on showing what it
announced.

**The tag cannot contain the file the tag produces**, and this reads as a
mistake every time. `history:build` needs the tag to exist before it can date
the release, so the history commit necessarily lands after the tag and the tag
does not include it. That is not a corner anyone cut: `git show
v0.1.0:lib/icon-history.json` says `released: false`, because at the moment
v0.1.0 was tagged it was true.

**A release does NOT touch the "new" dot, and this paragraph used to say the
opposite.** It once read "a release clears every new dot, and that is the
point", because `isNewSince` compared each drawing's added date against
`releasedAt`. That rule is gone, for the two reasons `lib/icon-badges.json`
records: it cleared the badges of the very drawings the release was announcing,
and a set shipping twice in a week showed a badge for about a day.

The badge is an **age**. `isNewSince` asks whether a drawing was added inside
`newForDays`, floored by `clearedBefore`, both in `lib/icon-badges.json`, which
is source rather than generated and which only Zafar changes, stated explicitly,
every time. `clearedExcept` lists names the floor skips (the window still
applies): a date floor cannot follow a release, and `car` and `rocket` were first
drawn on a branch on 4 and 9 Sep 2026 and shipped in 1.0.0, so the v0.8.0 floor
of 22 Sep would have cleared two of the release's own badges. **Cutting a release must never touch either value.** Read that file
before saying anything about what a badge does; the sentence above stood here
wrong for long enough to mislead a session into offering to clear 78 of them.

**A changelog only ever grows. Never delete or reword a published entry.** Every
changelog surface is generated and redrawn from scratch on every build, so a bug
in the *shape* of the data does not fail, it silently publishes less history than
yesterday. Both surfaces were built from `releasedVersion` and
`previousReleasedVersion` — two scalars, therefore two entries — and cutting
v0.1.2 deleted v0.1.0 from the board and printed "Initial release" over v0.1.1.
It survived v0.1.1 only because with two tags the wrong shape and the right one
agree.

Anything that lists releases reads `HISTORY.releases` / `SET_RELEASES`, which
holds all of them with per-tag counts and membership; `initial` marks the oldest
tag and nothing else. `build-history.mjs` reads the file already on disk and
refuses to write one that has lost a release it previously recorded, so the
committed file is the record. If a tag is genuinely being retracted, delete its
entry deliberately in a commit that says so.

> Deleting a tag to test that guard rewrites its date, because a lightweight
> tag's `creatordate` is its commit's. Recover the original from
> `git show v<older-tag>:lib/icon-history.json`, which recorded the date and lets
> you find the commit by it. Better: don't delete the tag.

**A redrawn icon belongs in every changelog, shown before against after.** A
release is not always drawings added, and naming a correction is not announcing
it: "shuffle redrawn" asks the reader to remember what `shuffle` used to look
like, which nobody can, and remembering is the whole thing the drawing changed.
So each entry carries both documents and every surface prints them side by side,
same size, same ink, same ground.

`build-history.mjs` bakes them into `updated` on each release and on
`unreleased`, out of the two refs that bound the window — the previous tag and
this one, or the newest tag and the working tree. Both sides come off the refs,
never off disk for a released entry, so redrawing the same icon again does not
rewrite what an older entry was published showing. The pair shown is the first
of a name's **eight** files that genuinely differs across the window (stroke,
two-tone, duotone and fill, rounded first and then sharp), and `updated` carries both
`style` and `corners` to say which. Where nothing differs, the pair is null and
the surfaces fall back to naming the icon. Where the window did not open with
the drawing at all, it is an addition rather than a redraw, whatever its dates
say — `megaphone` was drawn, retired and drawn again across v0.1.4.

**A sharp pair is labelled sharp, on every surface.** Rounded first is what
makes the label mean something: a correction that moved both treatments shows
the rounded drawing, the one a reader recognises, and sharp is reached only
where the rounded files are identical across the window — a change confined to
the treatment, whose pair is the only pair there is. Shown unlabelled, those
read as corrections to drawings nobody touched, which is what the diagonal end
cut would have published across 304 names.

**Candidates are nominated by `git diff --diff-filter=M` over exactly those six
folders, and the filter is load-bearing.** A redraw is a file both trees carry
whose content differs, and `M` is that sentence: nominating from it means every
candidate has a pair before `redrawn` is called, which is what keeps the rule
that a changelog never names a redraw it cannot show. Drop the filter and
v0.3.0 — which *added* a sharp drawing for every name — nominates 585 names
against the 48 it published, 537 of them with nothing to look at, and rewrites
an entry that has already shipped.

**A release's membership is a fact about its tree, not about dates.** The same
`megaphone` decides this one too, and it was wrong on every generated surface
until 26 Aug 2026. Windows used to be computed by comparing each drawing's
`added` date against the two tags, which is only the same question while nothing
is ever retired: `megaphone` was drawn on 24 August, retired forty minutes
before v0.1.2 was cut and drawn again after v0.1.4, so the arithmetic counted it
into three releases whose trees do not contain it. Every generated surface
published 548 where `git ls-tree v0.1.2:icons/stroke` says 547, and announced 21
drawings added where the tag added 20.

The Figma Changelog page — the one surface with no generator, written by hand off
the tags — was the one that was right, and it had been sitting there disagreeing
with the other four. So `held(ref)` now answers membership and counts straight
off `git ls-tree`, one subprocess per tag: `names` is what this tag holds and the
previous one did not, `count` is the whole tree including drawings retired since,
and an icon's `version` is the first tag whose tree actually carries it. Dates
still nominate redraw candidates, cheaply, but they no longer decide anything.

> The general form, worth applying to the next surface that counts something:
> where a fact is recorded in the repository itself, ask the repository. A date
> is a proxy for membership and proxies drift.

Two ways this went wrong before, both guarded now:

- **A release that both added and corrected announced only the additions.** The
  copy and the tiles each picked whichever list was non-empty and dropped the
  other, so v0.1.2's redrawn `shuffle` shipped unmentioned on both surfaces
  while 21 added drawings were listed above it. Print both lists, always.
- **The redraws are read off git every build**, so anything that stops a window
  reading publishes an entry announcing fewer corrections than yesterday — the
  same failure as a dropped release, one level down. `build-history.mjs` refuses
  to write a file in which a recorded entry has lost redraws.

**`paper:check` is the only check that drifts** when the date moves. The rest,
`cover`, `data`, `community` and `readmes`, are counted off `icons/` and do not
care when the release was.

`data` does care which release is newest, because the bundles say what it added
and the Figma plugin announces it. Tagging leaves that alone. Naming a version
over drawings that are already committed changes it, so that commit needs
`pnpm history:build` and then `pnpm data:build`, in that order. `ship` runs both.

### Publishing the packages

Needed only when a package's contents changed. The CLI and the MCP server each
bundle their own `icons.json`, so new drawings mean a new version of both; React
ships its components and needs one too.

**Pushing a `v*` tag publishes them.** `.github/workflows/publish.yml` runs on
the tag and publishes every package whose version npm does not have yet, by
trusted publishing (OIDC), so no token is involved and nobody approves it with
2FA. A package that kept its version is skipped, and re-running the workflow
after a failure carries on from where it stopped. npm ends direct publishing
with tokens that bypass 2FA in January 2027, which is why this moved off a
laptop. The trust is set per package on npm and names the workflow file; the
command that sets it is at the top of that file.

By hand, from a machine signed in to npm, the same thing is the lines below.
There is no npm `workspaces` field in the root manifest, only a
`pnpm-workspace.yaml`, so `npm publish --workspace` does not work. Publish from
each directory:

```bash
cd packages/react && npm publish && cd ../..
cd packages/react-native && npm install && npm publish && cd ../..
cd packages/cli && npm publish && cd ../..
cd packages/mcp && npm publish && cd ../..
```

The MCP server is also listed on the official MCP Registry, as
`com.keylineicons/mcp`, from `packages/mcp/server.json`. Every new MCP version
is published there too, with `mcp-publisher publish` from `packages/mcp`,
signed in by DNS for keylineicons.com. It goes **after** npm, never before: the
registry proves the name by reading `mcpName` out of the published package, so
a listing sent ahead of its npm version is refused. A version there can never
be replaced, only followed by a higher one.

Two things that cost time when they go wrong:

- **A version bump is two edits per package, three for the MCP server.** The
  manifest is what npm reads; the `VERSION` constant in `src/index.mjs` is what
  the binaries answer with; `server.json`'s two versions are what the registry
  installs. 0.1.1 shipped with the first two disagreeing. `check-versions`
  exists for that, and holds all three together.
- **npm reports a rejected publish as `E404`, not `401`.** A 404 on a `PUT` to a
  package that plainly exists means the token was refused, not that the package
  is missing. Check with `npm whoami` before believing the error, and re-run
  `npm login` if it answers 401.
- **`react-native` installs its own devDependencies.** Its build needs the
  types of `react-native` and `react-native-svg`, which the site has no use
  for, so they live in the package rather than the root manifest, and the root
  `tsconfig.json` excludes the package so `icons:ci` does not need them.
  `build-react --check` still guards it against drift, and it is written from
  the same pass as `react`, so the two cannot diverge. What only `npm publish`
  proves is that it compiles, which is why the `npm install` sits in the line
  above.
- **The root `tsconfig.json` leaves out `packages/react` too**, for time rather
  than dependencies. Its eight generated modules were about 80% of every root
  type check, and `next build` repeated that check on each deploy. `icons:ci`
  compiles the package on its own instead (`tsc -p packages/react`, once the
  sync checks have passed), so a generator change that breaks the types of one
  style module still fails CI and not only `npm publish`.
- **And it leaves out `registry/`, for the same reason.** The 13,536 standalone
  components `build-github-registry` writes were 53 of the 65 seconds of a cold
  root type check on 2 Nov 2026, and `next build` checked them a second time.
  They have their own project, `tsconfig.registry.json`, which `icons:ci` and
  `ship` run. The exclusion was meant from the start: `registry/icons` was left
  out when the registry landed on 16 Oct 2026, and went stale the same day when
  the files moved to one folder per style, so for two weeks every root check
  and every build paid for them.

`react` builds its `dist/` from `prepublishOnly`, so the directory is
gitignored and never commits; a stale local build cannot ship. `npm publish
--dry-run` runs that build and prints the tarball without authenticating, which
makes it a real check of the contents and no check at all of the credentials.
