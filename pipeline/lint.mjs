#!/usr/bin/env node
/**
 * Geometry and consistency linter for icons/.
 *
 *   node pipeline/lint.mjs [--json]
 *
 * The rule that matters most is COVERAGE, which encodes the variant architecture:
 * every name ships all four styles in both corner treatments (the parity rule,
 * 1.0.0), so a missing style or treatment is an error whatever the glyph's
 * shape. Which styles are drawn and which copy the stroke is decided by geometry,
 * measured from the path data and never guessed by name (pipeline/README.md,
 * *The coverage rule*), and is not checked here.
 */

import { readdir, readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { inspect } from './lib/svg.mjs';
import { minGap, box, boxFloor, roundedCorners, contains, diameter, subpaths, trimFreeEnds } from './lib/geom.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const ICONS = join(ROOT, 'icons');
const STYLES = ['stroke', 'two-tone', 'duotone', 'fill'];

/**
 * The corner treatments, linted as two independent sets.
 *
 * Every rule here is about one drawing or about one icon's styles agreeing, and
 * a treatment does not change either question: sharp owes the same coverage,
 * the same bounds across its own styles, the same spacing. So the two are keyed
 * apart rather than merged — merged, an icon would report six styles and every
 * COVERAGE and CONSISTENCY answer would be nonsense.
 *
 * The exemption lists stay keyed on the bare name, so `LEVEL`, `SKEW_KNOWN` and
 * the rest cover both treatments of an icon without being written out twice.
 */
const CORNERS = ['regular', 'sharp'];
const iconsDir = (corners, style) =>
  corners === 'regular' ? join(ICONS, style) : join(ICONS, corners, style);
const qualify = (corners, s) => (corners === 'regular' ? s : `${corners}/${s}`);

const json = process.argv.includes('--json');

/** Optical size bands, in grid units, keyed by container. */
const BANDS = {
  circle: [21.5, 22.5],
  square: [19.5, 20.5],
  bare:   [15.5, 22.5], // bare glyphs vary by form; the floor is what catches undersizing
};

/**
 * Optical shapes, and the ink each one is drawn to.
 *
 * A drawing is sized by the shape it reads as, not by the box it happens to
 * occupy: a disc has to run wider than a square to carry the same weight, since
 * its corners are missing. Measured across the set, the two square-ish classes
 * are already systems — 93 of 97 round forms sit at 22 and 86 of 94 boxes at 20.
 *
 *   circle      22 x 22      square    20 x 20
 *   horizontal  22 x 18      vertical  18 x 22
 *
 * Only the long axis is enforced on the rectangles. Their short axis is where an
 * object's own proportion legitimately lives — a credit card is not as deep as
 * an envelope — and the envelope guidance already covers it: go past 3 units of
 * padding only when the object is honestly narrow.
 */
const SHAPE_SIZES = { circle: [22, 22], square: [20, 20], horizontal: [22, null], vertical: [null, 22] };

/**
 * The narrow rectangle: 22 x 16 and 16 x 22.
 *
 * A fifth size, granted to objects that are honestly narrower than the house
 * rectangle. It exists because the alternative was worse: at 18 wide a phone
 * takes exactly `file`'s ink box and reads as a tablet. The long axis is still
 * 22, so these are held to the same rule as any other rectangle — the list is
 * here to record which drawings are allowed the 16, and why.
 */
const NARROW = new Set([
  // A traffic light is a narrow housing: at 18 wide its three lamps float in a
  // box that reads as a domino.
  'traffic-light',
  'mic', 'smartphone', 'smartphone-horizontal',
  'smartphone-arrow-down', 'smartphone-arrow-down-left', 'smartphone-arrow-in-down-right',
  'smartphone-arrow-in-right', 'smartphone-arrow-in-up', 'smartphone-arrow-in-up-right',
  'smartphone-arrow-left', 'smartphone-arrow-up-left', 'smartphone-check',
  'smartphone-minus', 'smartphone-plus', 'smartphone-x',
]);

/**
 * Drawings that classify into a shape but are deliberately not at its size.
 *
 * Grouped by the reason, because a list this long is only defensible if every
 * entry has one:
 *
 * - **compact marks** — a caret is punctuation, not an object, and sizing it
 *   like one would make it shout. Same family as the CHEVRON exemption.
 *   `double-check` belongs here too, at 21 x 14. The odd extent gets raised as a
 *   defect and is not one: it sits on half-units, so its padding is 1.5 either
 *   side and it centres exactly. It is a mark sized against `check`, not a
 *   horizontal rectangle that fell a unit short of 22.
 *
 *   `question` joins them at 10 x 16. It is narrow, so the classifier reads it
 *   as a vertical rectangle and asks for 22 — which would make it the tallest
 *   mark in the set by five units, against `check` at 16 x 12, `plus` at 16 x 16,
 *   `caret-down` at 16 x 14 and `x` at 12 x 12. Drawn at 22 it towers over every
 *   one of them, which is what got it sent back. 16 is the band those four
 *   already occupy. Note the size cannot be split from the shape here: the dot
 *   and its 2-unit gap are absolute, so a taller glyph is a wider bowl, and at
 *   22 the bowl reaches 14 across.
 *
 *   `alert` is `question` again, and is here for the same reason rather than a
 *   new one: 2 x 16, so the classifier calls it a vertical rectangle and asks
 *   for 22. It is the same mark drawn against the same four, and the two have
 *   to match each other: a question mark and an exclamation mark sitting five
 *   units apart in a sentence of icons is the defect this would cause.
 * - **media controls** — `pause`, `skip-*` and `stop` are sized as a set against
 *   each other, not against the shape classes. `play` is **not** in that set: it
 *   grew to 18 x 22 and is now exactly the vertical size, so it needs no
 *   exemption. Do not re-add it.
 * - **diagram glyphs** — a git node or a terminal box is sized by the thing it
 *   contains rather than by its silhouette.
 * - **read as a box by the classifier, but not one** — the four diagonal arrows.
 *   `opticalShape` calls them `square` because their corner reach is tiny (0.62,
 *   against a rounded square's 1.66): a corner-to-corner shaft with a head on
 *   the end touches all four corners of its own box more closely than a square
 *   does. They should fall through to the spread floor instead, which is what
 *   actually governs a diagonal — and they clear it comfortably, with a hull of
 *   19.0 against a floor of 15.5. This is a known limit of the classifier, not
 *   an opinion about the drawings. An edge-midpoint test was tried as a fix and
 *   does not work: `outlines()` samples a straight edge only at its endpoints,
 *   so a square's own edge midpoint measures as far from ink as an arrow's.
 * - **answered objects** — each has a documented reason: `credit-card` is
 *   honestly shallower than a square and should not be stretched to 20 x 20,
 *   the octagons cover ~360 units at 20
 *   against a disc's ~380 at 22 and would be far too heavy at 22, `user` is
 *   a head of 8 over shoulders 16 wide and 10 tall (20 since 26 Nov 2026),
 *   its width set by the dome, and `settings` cannot be scaled at all — its 16
 *   tooth fillets are absolute tokens, so growing the gear is a redraw rather
 *   than a resize.
 * - **their own proportions** — `bell` and `paperclip` are drawn to a shape the
 *   size ladder cannot hold. A bell stretched to 22 reads as a long nose, and a
 *   paperclip is fixed by its wire: pitch 3.5 and bends of 1.75 / 3.5 / 5.25 are
 *   absolute, so filling 22 can only lengthen the straight runs, which stretches
 *   the clip rather than enlarging it. Both were tried at 22 and rejected on
 *   sight. Sizing follows the drawing here, not the other way round. The clip's
 *   runs were lengthened a unit each way on 17 Sep 2026, his size: 16 by 18 on
 *   the path, 18 by 20 painted.
 * - **`repeat` and `repeat-1`, sized against the loop family they belong to.**
 *   Both classify as `circle`, and the classification is an artefact of their
 *   own symmetry rather than a reading of the drawing: `repeat` is 180-degree
 *   symmetric, so its two pairs of corners agree (4.43 at the hooks, 3.12 at
 *   the chevrons) and `hi - lo` falls to 1.31, under the 1.5 the circle test
 *   allows. `refresh-cw` and `rotate-cw` are the same idea drawn as an actual
 *   circle at the same 20 x 20, and they escape the bucket only because an
 *   arrowhead fills one corner and pushes `hi - lo` to 2.65. Same size, same
 *   family, opposite verdicts, decided by whether a tick happens to sit in a
 *   corner.
 *
 *   Which leaves the sibling comparison to settle it, and it is not close:
 *   `shuffle` — two rails and two 45-degree chevrons, the closest drawing in
 *   the set — is 20 x 20, as are `refresh-cw` and `rotate-cw`. Rendered beside
 *   the three at 40px, `repeat` at 20 matches them and `repeat` at 22 is
 *   visibly the largest glyph in the row. Sizing follows the family here.
 *
 * - **`wifi`, whose height is not a free axis.** The gap ladder fixes it
 *   completely: the origin mark paints 1, MIN_ELEMENT_GAP puts the first arc at
 *   r=4 and each next one 4 further out, so three arcs reach an ink radius of 13
 *   and the drawing is 13 + 1 = 14 tall, full stop. The only free number is the
 *   fan's half-angle, so `horizontal`'s 22 has to be bought by opening the fan
 *   to 113 degrees — drawn, and rejected as too wide. Reaching 22 x 18 honestly
 *   would need a fourth arc, which is a different icon. It ships at 18 x 14,
 *   sin(half-angle) = 2/3, which puts the outer tips on x = 4 and 20. The
 *   partial states are covered by LEVEL instead, and `wifi-x` classifies as
 *   nothing and answers to the spread floor, so neither needs listing here.
 *   `wifi-info` does need listing, and for the same reason as the base rather
 *   than a new one: its sign is narrow enough to sit inside the fan's own ink,
 *   so the compound measures the base's exact box, 18 x 14, and inherits the
 *   base's problem with it — as does `wifi-exclamation`, which carries the same
 *   sign inverted. Read the group together: a compound is listed here only when
 *   its sign is narrow enough to keep the base's box. `wifi-x` widens to 22 and
 *   drops out.
 *
 * - **`grip-vertical` and `grip-horizontal`, drawn to the proportions the
 *   handle is known by.** Six dots 4 across, on centres 6 apart and 7 down, which
 *   puts the ink at 10 x 18 and its transpose at 18 x 10. The long axis reaches
 *   22 only by opening the pitch to 9, which is 5 units of daylight between
 *   dots and reads as scattered marks rather than as a handle, or by adding a
 *   fourth row, which is a different drawing. A drag handle is the one glyph
 *   whose whole job is to look grippable, and the density is what does that.
 *   Both are listed, because the pair are exact transposes and one of them
 *   passing while the other warns would be the rule disagreeing with itself.
 *
 * - **`chart-pie`, whose slices are pulled apart.** An exploded pie has no
 *   slice reaching the rim in every direction, so its box is not the circle's.
 *   Its three slices of 90, 60 and 210 degrees each slide out along their own
 *   bisector by `2 / sin(half their own angle)`, which is the only set of
 *   offsets that puts the house 2 on all three cuts at once; measured off the
 *   painted silhouette they come to 2.000, 2.000 and 2.000. That fixes the ink
 *   at `2r + 7.464` wide by `1.866r + 6` tall, so 22 wide caps the radius at
 *   7.27 and it ships at r = 7: **21.46 by 19.06, centred on its own box.**
 *   There is no radius that reaches 22 by 18, and no uniform offset that holds
 *   2 on every cut. The width is the geometry's answer rather than a miss.
 */
const SIZE_KNOWN = new Set([
  'caret-down', 'caret-left', 'caret-right', 'caret-up', 'check', 'double-check',
  'alert', 'menu', 'minus', 'more-horizontal', 'more-vertical', 'question',
  'grip-horizontal', 'grip-vertical',
  'pause', 'skip-back', 'skip-forward', 'stop',
  'git-commit-horizontal', 'git-commit-vertical',
  'terminal', 'terminal-asterisk',
  'octagon-alert', 'octagon-x', 'package', 'package-check', 'settings', 'user', 'x',
  // octagon-x's own 20 x 20 octagon with the dot for its sign, and alone (2.0.0).
  'octagon-dot', 'octagon',
  // The plain hexagon (2.0.0) is drawn equilateral, so its proportion is fixed: 22 tall makes it 20
  // wide, and 22 wide would stand it 25 tall, past the canvas.
  'hexagon',
  // Six petals on an equilateral hexagon (2.8.0): the hexagon's own proportion, so 22 tall makes it 20 wide.
  'flower',
  // 3.1.0: the hex bolt's head and the eight- and twenty-sided dice stand on the same equilateral
  // hexagon, ink 20 x 22 exactly as hexagon's, so they take its reason.
  'bolt', 'dice-d8', 'dice-d20',
  // 3.1.0: `user` verbatim and unmoved, 16 x 20 like `user` itself, with the alert's bar and dot in the
  // empty corner above the shoulder. A sign two wide does not move its base (wifi-info keeps its own);
  // the review round of 25 Nov 2026 ruled that, against the 3 left the corner signs take.
  'user-alert',
  // 3.1.0: layers-arrow-up's stack and arrow without the end bar (one step, not to the end), the same
  // 22 x 20 box. The rounded half reads as landscape; without the bar the sharp half's stack leaves all
  // four corners empty and classifies as a circle.
  'layer-arrow-up', 'layer-arrow-down',
  // 3.1.0: the slash runs corner to corner as on every -off, so the sharp half paints 1..23 both
  // ways and classifies as a square: pen-off's reason, below.
  'layer-mask-off',
  // 3.2.0: alert's own bang twice, side by side, 16 tall like `alert` above: a pair of marks run to
  // the band would outweigh the single one it doubles.
  'alert-double',
  // 3.2.0: `mouse` verbatim, his 18 capsule (below), with the lock in the corner box beside it.
  'mouse-lock',
  // 3.2.0: -off forms over 20 x 20 bases, table-off's reason: the slash paints 1..23, so the
  // sharp butt corners put ink in all four corners and the drawing classifies as a square.
  'app-window-off', 'credit-card-off', 'iframe-off', 'piano-off', 'picture-in-picture-off',
  'scan-box-off', 'square-arrow-out-up-right-off',
  // 3.2.0: speaker's own 22-tall cabinet with a second standing behind it, and train-front's
  // 22 x 22 under a tunnel's arch: both reach all four corners and read as squares, at the
  // height of the drawing each one doubles or frames.
  'speakers', 'train-front-tunnel',
  // 3.3.0: clapperboard is 20 x 20 and its -off paints the slash's 1..23, table-off's reason above.
  'clapperboard-off',
  // 3.9.0: -off forms whose slash sets the box, table-off's reason above. square-dashed's 20 x 20
  // frame and the speaking figure paint the slash's 1..23 in both corners; mail's 20 x 16 envelope
  // only in sharp, where the butt corners put ink in all four corners and it reads as a square.
  'mail-off', 'square-dashed-off', 'user-voice-off',
  // 3.3.0: the -start and -end pair's 20 x 22 with the bar moved to the middle. Symmetric both ways, its
  // four empty corners read as a circle's, layer-arrow-up's misreading; the pair is not flagged.
  'align-horizontal-justify-center',
  // 3.3.0: circle's 22 with node boxes on its four diagonals. The boxes put ink in all four corners, so
  // it classifies as a square.
  'vector-circle',
  // 3.3.0: one note on music-note's own line, 2 to 22 with the head at the same height. Run to the
  // vertical band's 22 it would stand a unit past the beamed pair it sits beside, at both ends.
  'eighth-note',
  'bell', 'paperclip', 'wifi', 'wifi-info', 'wifi-exclamation',
  'repeat', 'repeat-1',
  'arrow-down-left', 'arrow-down-right', 'arrow-up-left', 'arrow-up-right',
  'chart-pie',
  // The slash is what sets an `-off` box, not the drawing: it runs corner to
  // corner and paints 1..23 whatever it negates. `pen-off` reads as a square
  // only because the pen went full-bleed on the diagonal on 8 Sep and now puts
  // ink near all four corners — before that the two spare corners were empty
  // and it fell through to the band. The base is 22 x 22 and the slash is 22
  // long; there is no 20 available to either of them.
  'pen-off',
  // The square bubble is 20 x 20 and its `-off` form paints 1..23 like every
  // other slashed drawing; the sharp slash's butt corners put ink in all four
  // corners, so the sharp half classifies as a square where the rounded half
  // falls through. Same drawing, same box, same reason as `pen-off`.
  'message-square-off',
  // cctv is 20 x 20; its -off paints the slash's 1..23 like the two above
  'cctv-off',
  // table is 20 x 20; its -off paints the slash's 1..23 like cctv-off's
  'table-off',
  // image is 20 x 20; its -off paints the slash's 1..23 like table-off's (1.7.0)
  'image-off',
  // The same box for the same reason, 27 Sep 2026: captions and subtitles are
  // 22 wide and their -off forms add the slash's height, and square-play's
  // square is 20 x 20, so the slash puts ink in all four corners of each.
  'captions-off', 'subtitles-off', 'square-play-off',
  // 2.5.0's -off forms over 20 x 20 bases, for the same reason as table-off: the slash paints
  // 1..23, and the sharp slash's butt corners put ink in all four corners, so the sharp half
  // classifies as a square (ev-charger-off's bolt and plug reach them in both halves).
  'bookmark-off', 'ev-charger-off', 'keyboard-off', 'oven-off', 'server-off', 'washing-machine-off',
  // square-sparkles (2.5.0): square's own 20 x 20 frame with the house sparkle seated in its
  // corner notch, the big star's tip running a unit past the frame on that side, so it paints
  // 22 wide over a square. The star does not shrink to 20 for the rule: it is the sparkle every
  // -sparkles compound shares.
  'square-sparkles',
  // bus-front and refrigerator-mini (2.5.0): his drawings, 22 wide, whose sharp halves square the
  // mirrors and the door corners, putting ink in all four corners, so sharp reads them as squares.
  'bus-front', 'refrigerator-mini',
  // The alarm clock's face is r=8, the largest that keeps its bells the house
  // 2 off it, and its bells end one unit outside the face as he approved them,
  // so it paints 20 x 22 and reads as a circle. Reaching 22 wide means bells of
  // 33 degrees, back toward the ears he cut by half on 15 Sep 2026.
  'alarm-clock', 'alarm-clock-check', 'alarm-clock-plus', 'alarm-clock-minus',
  // His own 3, 5 and 6 of 17 Sep 2026: the top bars and the 6's neck stop on 21
  // over the bowl rather than running on to 22, so they paint 21 wide. The H is
  // shared with 1, 2 and 4 and does not move to make up the unit.
  'heading-3', 'heading-5', 'heading-6',
  // His capsule, 12 by 18 on r=6, painting 14 by 20. It was run to 22 for this
  // rule and he asked for his own 18 back on 17 Sep 2026: a mouse taller than
  // that reads as a stretched pill.
  'mouse',
  // Compact marks drawn at the plus, minus and x mark size (22 Sep 2026), not
  // stretched to the band: an equals sign 22 wide reads as a menu, and an
  // asterisk or a divide sign at full size outweighs every sign beside it.
  'asterisk', 'divide', 'equal', 'equal-approximately', 'equal-approximately-not',
  'equal-not', 'x-line-top',
  // Punctuation at the same mark size (2.0.0): the shipped dot's 4 mark for the dots, minus's
  // weight for the rest. A colon or a pipe run to 22 reads as a divider, a comma as a quote.
  'accent-grave', 'colon', 'comma', 'pipe', 'semicolon', 'tilde',
  // One of more-horizontal's beads on the centre (5 Oct 2026): the separator,
  // status and radio dot of a component library. It is the size of the mark it
  // stands in for; a 20-unit disc is `circle` filled.
  'dot',
  // The table's own 20 x 20 frame with the sign on one edge, overhanging it by
  // 2, so they paint 20 by 22. Every table op keeps the table's frame at its
  // size (Zafar, 24 Sep 2026: "your tables are changing their size"); run to 20
  // on the long axis, the frame shrinks to 16 and stops being the table. The
  // sharp half's square corners classify it as a square; the rounded half,
  // opened on the edge, falls through, which is why only sharp reports.
  'table-rows-add-above', 'table-rows-add-below', 'table-rows-remove-above', 'table-rows-remove-below',
  'table-columns-add-before', 'table-columns-add-after', 'table-columns-remove-before', 'table-columns-remove-after',
  // 3.1.0: the moves keep the same frame with the arrow on the edge, the same reason
  'table-columns-move-before', 'table-columns-move-after', 'table-rows-move-up', 'table-rows-move-down',
  // His alien of 28 Sep 2026: the head is an egg, taller than it is wide, and he
  // kept it 20 wide under its 22 over the 22 x 22 dome it was first drawn as, so
  // it paints 20 x 22 and reads as a circle.
  'alien',
  // The long arrows of 6 Oct 2026 (1.8.0) take arrow-left-right's shaft, 3..21,
  // which is where arrow-left-right and move already stop. A line carries no
  // body to fill a horizontal band with: run to 22 it would paint 1..23, the
  // padding kept for round and frame-filling forms, and land on the other
  // set's shaft exactly. The diagonals sit in a 3..21 square and pass as drawn.
  'move-up', 'move-down', 'move-left', 'move-right', 'move-horizontal', 'move-vertical',
  // The four pairs took the same head of 4 the same day, his call, and their
  // rows stepped in to 7 and 17 so the wings stay inside the 20 square they
  // shipped at. That leaves every corner of the box 3.24 to 4.10 from ink, so
  // the classifier reads a circle and asks for 22: `repeat`'s artefact above, a
  // reading of their half-turn symmetry rather than of the drawing. They stay
  // 20, as `shuffle` is.
  'arrow-left-right', 'arrow-right-left', 'arrow-down-up', 'arrow-up-down',
  // arrow-right-left-4 (1.8.0) is that pair with one barb each, the same 20 wide
  // and the same half-turn symmetry, so the same circle reading.
  'arrow-right-left-4',
  // The math letters of 2.1.0 stand at the set's letter height, 20, as bold,
  // heading and type do: run to the vertical band's 22 a sigma stands taller
  // than every letter beside it. Omega and pi reach 22 on their width.
  'sigma', 'lambda', 'phi', 'function',
  // grid-2x2's 20 x 20 with a sign in the corner paints 22 x 22, as the shipped
  // grid-2x2-plus does; the sharp x's butt ends put ink in the fourth corner, so
  // only its sharp half classifies as a square (table-off's reason).
  'grid-2x2-x',
  // 2.2.0: alarm-clock-x and octagon-minus are their shipped families' drawings with a new sign, so
  // they keep alarm-clock's and octagon-x's 20. The skull stands 20 wide by 22 tall, a skull's
  // proportion: run to a 22 circle it is a face, which Emoji already draws. The factory is a
  // landscape building, 22 by 20, that the classifier takes for a square. rocket-off is rocket's 22
  // under the slash, and the slash's corners are what make the pair read as a square.
  'alarm-clock-x', 'octagon-minus', 'skull', 'factory', 'rocket-off',
  // 3.4.0: alarm-clock-alert is alarm-clock's drawing with the alert sign inside the face, so it
  // keeps the family's 20 for the same reason as alarm-clock-x.
  'alarm-clock-alert',
  // 2.3.0, his stays drawings, which read as squares only because a thin part reaches a corner. The
  // microwave's body is the house's 22 x 18 rectangle with its feet below, and the sharp half's
  // square corners sit within the classifier's reach of the box corners (the table ops' reason). The
  // charger's post is 12 by 20; its plug's prongs and the ground's end put ink in the right-hand
  // corners. The lighthouse's tower is 10 wide; its beams fill the corners, and each keeps the house
  // 2 off the gallery only at 22. The coffee maker is an open frame, head and stand, round his carafe,
  // which leaves no unit to give back without redrawing the carafe.
  'microwave', 'ev-charger', 'lighthouse', 'coffee-maker',
  // 2.7.0, the two lower levels of `audio-lines`: its five bars at its own 18 width, each bar cut to the
  // level (his ask, 15 Nov 2026: "change the low and medium to 5 bars"), so the three read as one meter.
  // Short enough to classify as horizontal, where a long side of 22 would make the low and mid levels a
  // wider meter than the full one they step up to.
  'audio-lines-low', 'audio-lines-mid',
  // 3.0.0: the hexagon's fractions, a quarter to the whole, cut inside the plain hexagon's own
  // outline, so they keep its equilateral proportion: 22 tall makes them 20 wide.
  'hexagon-quarter', 'hexagon-third', 'hexagon-half', 'hexagon-two-third', 'hexagon-three-quarter',
  'hexagon-five-sixth', 'hexagon-full',
  // The ship's wheel (3.0.0): six spokes 60 degrees apart through an r = 7 rim, flower's six-fold
  // proportion, so the upright spoke's 22 makes the slanted pairs 20 wide. Stretched to 22 the slants
  // leave 60 degrees and it stops being a wheel.
  'ship-wheel',
  // The elevator (3.0.0) is a landscape composition, the 12 x 18 car with the arrows' column beside it,
  // 22 by 20, that the classifier takes for a square: factory's reason.
  'elevator',
  // armchair and bus-double-decker (3.0.0): drawings 22 x 22 on round corners whose sharp halves square
  // the back's and the roof's corners, putting ink in all four corners, so sharp reads them as squares
  // (bus-front's reason).
  'armchair', 'bus-double-decker',
  // 3.8.0: jellyfish (20 x 22) and network (22 x 20) leave all four corners empty and classify as
  // circles, but each is at 22 on its long axis and its proportion is the subject's: the bell over
  // its tentacles stands taller than it is wide, and a machine on its network line is a wide
  // drawing. Scaled to 22 both ways either would pass the canvas: hexagon's reason.
  'jellyfish', 'network',
  // 4.0.0: three pieces of furniture and equipment, 22 wide, that the classifier takes for squares. The
  // chest of drawers is wardrobe's plan, a top that runs past the body on both sides with feet under it,
  // 22 x 22; wardrobe's straight legs stand in from the corners, the chest's bow out into all four. The
  // shelving unit is a landscape rack, 22 by 20, factory's and elevator's reason: its boards run past the
  // posts to the corners, and two openings of 6 with the feet below leave no unit to give back. The
  // turntable's deck is 22 by 20 because the record and the arm fill 12 of it with the house 2 above and
  // below, so a deck of 18 has no room for both.
  'chest-drawers', 'shelving-unit', 'turntable',
  // 4.1.0: three drawings 22 on the long side that the classifier takes for squares. The drone is four
  // rotors at the corners of a square with the body between them: run in to 20 the rotors close on the
  // body past the house 2, which the sharp half's square body already leans into. The 3D printer is its
  // head over three layers that grow, every gap the house 2, so the stack is 22 tall with no unit to
  // give back and the gantry runs as wide. The sewing machine is a landscape drawing, 22 by 20, whose
  // bed and hand wheel reach the corners: factory's and elevator's reason.
  'drone', 'printer-3d', 'sewing-machine',
  // 4.1.0: only their sharp halves read as squares. The child seat is 22 x 22 on round corners that
  // sharp squares off: armchair's reason. layout-star is the layout's own 20 x 20 frame with the star
  // seated in its open corner and running past the frame on both sides: square-sparkles' reason.
  'child-seat', 'layout-star',
  // 4.2.0: shipped bases with a shipped sign. The base keeps its size and the sign in its corner runs 2
  // past it, so the pair is 22 where the classifier sees a square: grid-2x2-x's and table-rows-add's
  // reason. history-sparkles is history's own 20 with the stars beside it, 22 by 20, whose empty corners
  // read as a circle's.
  'book-star', 'film-check', 'film-minus', 'film-x', 'grid-2x2-minus', 'history-sparkles', 'image-cog',
  'image-star', 'table-cog',
  // 4.2.0: -off forms whose slash sets the box, table-off's reason above.
  'signal-off', 'sword-off',
]);
/**
 * Drawings of a real product, which keep the product's proportions and radii
 * rather than the set's.
 *
 * A generic case is a rounded box and takes the house square and the radius
 * ladder. A branded one is recognised BY its outline: the earbuds case is 20
 * wide by 18 on r=5, and squared to the house 18 on r=4 it stopped being that
 * case. So these are exempt from the size a shape is held to and from the
 * ladder, plates included, and nothing else: padding, spacing and the plate
 * checks still apply. Zafar, 14 Sep 2026: "that's a real product and the shape
 * with radius must be exempted in this case."
 */
const PRODUCT_KNOWN = new Set(['airpods', 'airpods-open']);
/**
 * Punctuation drawn at the size it sits at beside text (2.0.0), which no reach
 * floor can ask more of: a comma or a backtick 16 tall is a quote mark. Their mark size is SIZE_KNOWN's compact marks'; this
 * lifts only the 15.5 floor, as ladder dots are lifted from it.
 */
const PUNCTUATION = new Set(['accent-grave', 'comma']);
const MIN_PAD = 1;

/**
 * What a squared cap is allowed to add to the box, on the sharp treatment only.
 *
 * Sharp keeps the drawing and squares the caps, and the endpoint moves out along
 * its own tangent by the half-width so the butt cap paints where the round cap's
 * disc reached. The tip therefore lands in exactly the same place. What does not
 * is the cap's two corners: a round cap reaches `h` from the endpoint in every
 * direction, and a butt bar reaches `h` across the tangent, so on an axis the
 * pair together reach `h·|sin θ| + h·|cos θ|`, worst at 45° where it is `h√2`.
 *
 * So a diagonal end can sit `h(√2 − 1)` further out than the rounded drawing it
 * came from, and no further. 145 of the sharp icons report a padding of exactly
 * 0.5858 for this reason, every one of them a 45° arrowhead, check or negation
 * slash whose rounded sibling sits exactly on the 1-unit floor: `bell-check`'s
 * tick, the `-off` slash at `M1.2929 1.2929`, the `arrow-*-narrow-wide` heads.
 *
 * Derived rather than chosen, which is the whole point. The floor still bites at
 * 0.5857, so a sharp drawing that genuinely crowds the canvas is still an error,
 * and the allowance cannot grow to cover one.
 */
const CAP_CORNER = (2 / 2) * (Math.SQRT2 - 1);
// PADDING asks the full unit of sharp again since 5 Sep 2026: every sharp
// diagonal free end is cut back to its round cap's box (sharp-cap-cut.mjs), so
// no sharp drawing paints outside its rounded sibling and a padding under 1 is
// a regression, not the cap being itself. The allowance stays where it was
// derived for the interior corners below. A hundredth of slack is the
// converter's four decimals: bookmark, play and triangle-alert carry sharp
// plates a ten-thousandth inside 1.00, and 0.99 catches every real breach
// (the shipped overshoot padded 0.586).
const padFloor = (corners) => (corners === 'sharp' ? MIN_PAD - 0.01 : MIN_PAD);
/**
 * Allowed difference between opposing paddings.
 *
 * The design guide asks for icons centred by visual weight, not by bounding box,
 * and this measures the bounding box — so it can only ever be an approximation.
 * A whole unit of slack is the price of that: on a 24 grid with integer
 * coordinates, any glyph whose total extent is odd cannot sit centred, and the
 * leftover unit has to fall on one side. Beyond a unit the glyph really is
 * pushed off to one side, which is what this is for.
 */
const MAX_SKEW = 1;

/**
 * Icons that were already off-centre when the equal-padding tier below was
 * added, listed by name so nothing new joins them by accident.
 *
 * One is answered: `bell-*` is the documented case where a narrow body cannot
 * reach its own ink corner, so the modifier sits outside it. `user-*` sat here
 * too until 26 Nov 2026, 3 over 2 on an odd 19 (head 8, gap 2, shoulders 9).
 * The shoulders went to 10 in the base and every compound took the base, so
 * the figure is 20 and the family centres on whole pads. `user-zap` left with
 * them: its bolt went 2 right into the corner of user-plus's sign box (his pick
 * the same day, over a 6-wide bolt and over moving the base), so it runs 1 and
 * 1 across. The sign still sits outside the body. `git-graph`,
 * `terminal-cursor` and `signal-*` predate the rule and have not been
 * adjudicated. They are silenced, not blessed; see *A fractional extent is
 * almost always a defect*.
 *
 * `settings-dot` is NOT here any more, and how it left is the useful part. Its
 * badge still cannot be inscribed — `app-dot` puts one at (18,6) and `mail-dot`
 * at (19,17), both inside the base's box, and the gear cannot because of the
 * hub: a badge clearing the hub's ink by the guide's 2 must sit 2.5 + 1 + 2 + 4
 * = 9.5 from (12,12), a badge whose ink stays inside 2..22 must sit at (18,6)
 * or nearer, which is 8.485 away, and at (18,6) it lands 0.985 from the hub.
 * All true, and all beside the point: the drawing did not need a different
 * badge, it needed moving. Its extent is 21, so on integer coordinates the
 * spare 3 units fall 1 and 2 — which is what Zafar reported, 1 at the top and 2
 * at the bottom. Moved half a unit, it is 1.5 on all four sides and centred.
 * **An odd extent is not a defence; 21 centres perfectly well on half-units**,
 * which is what the tier below already said. The bell is a different case and
 * stays: an inscribed badge at (16,6) sits 2.24 from the dome's shoulder where
 * it needs 7, which is through the bell rather than beside it, and the bells
 * are 16 wide against the gear's 20, so they have room to sit off-centre in a
 * way the gear does not.
 *
 * `git-pull-request-arrow` is adjudicated the same day and is NOT a placement
 * error. Its shaft stands on x=18 and its head is a 2-unit chevron, both the
 * Git family's standard — `git-return`, `git-compare-arrows` and
 * `git-pull-request-create-arrow` use the same two. Its right edge falls a unit
 * short of `git-pull-request`'s only because an arrowhead is 6 units of ink
 * where a circle is 8. Reaching 22 would mean widening the head past the
 * family's or shifting the shaft off the family's column, so the extent stays.
 *
 * `package-*` joins the answered half on 4 Sep 2026, for the bell-and-user
 * reason exactly: the parcel's ink stops at 22 and its seam runs down x=12, so
 * a six-unit sign clearing the seam by 2 cannot start before 15 and cannot end
 * before 23. One unit outside the body, and no arrangement inside it.
 *
 * `banknote-minus` and `banknote-2-minus` join it on 15 Sep 2026. The banknote's signs sit below
 * the note's corner so its ring and ticks survive, and the note moves up 3 in
 * the compounds to centre them, `user`'s move; check, plus and x then paint
 * 1..23 both ways, but a minus is one bar on y=19, so its compound runs 1..20.
 *
 * `bin` used to be listed here at 18 x 21 with 2/1 padding. It was adjudicated
 * on 16 Aug 2026 and is now 18 x 22 with 3/3/1/1 — the vertical size, centred
 * exactly — so it is neither in this set nor a finding. Do not re-raise it.
 */
const SKEW_KNOWN = new Set([
  'banknote-2-minus', 'banknote-minus',
  // bell-zap (1.2.0) is bell-plus with the sign swapped for the centred bolt: even across, bell-plus's vertical
  'bell-check', 'bell-dot', 'bell-minus', 'bell-plus', 'bell-x', 'bell-z', 'bell-zap',
  // bell-z (3.2.0): bell-x's bell with his Z in the family's 6 box, so the same 2/1/1/2 skew.
  'git-graph', 'git-pull-request-arrow',
  // his heading numerals of 17 Sep 2026, one unit short on the right; see SIZE_KNOWN
  'heading-3', 'heading-5', 'heading-6',
  'package-arrow-down', 'package-arrow-left', 'package-arrow-right', 'package-arrow-up',
  'package-check', 'package-minus', 'package-plus', 'package-x',
  'signal-high', 'signal-low', 'signal-medium', 'terminal-cursor',
  // His placement, 4 Oct 2026: a zap's base stands where its -plus stands, and the bolt keeps the place it had
  // on that base in 1.5.0 (they were even across then, the base 1 right of the -plus). Each is its 1.5.0 drawing
  // moved 1 left, pixel for pixel, so it runs 1 vs 3 across (database 2 vs 4). Pushing the bolt flush into the
  // corner to even it out was the version he rejected: "wrongly anchored the zaps to the corner". user-zap ran
  // the same way until 26 Nov 2026, when he called its 1 vs 3 an error and picked the corner for it; these four
  // were not asked about and keep the 4 Oct placement.
  'database-zap', 'home-zap', 'house-zap', 'server-zap',
]);

/**
 * Minimum clear space between two separate elements, per the design guide.
 * Elements whose outlines cross are composites rather than neighbours and are
 * skipped, as are outlines lying on top of each other — that is how a duotone
 * carries a muted fill under its own stroke.
 */
const MIN_ELEMENT_GAP = 2;

/**
 * The circled currencies, whose letter clears the ring by 1 rather than 2.
 *
 * Two units is the daylight between two ELEMENTS, so that a reader can tell
 * them apart. A container is not a neighbour, it is the frame the drawing sits
 * in, and the two are never in danger of being read as one thing. Held off by
 * two, a letterform comes out at about half the well and reads as a mistake
 * rather than as spacing — which is exactly what Zafar called it on 9 Sep, and
 * this is his exception, taken deliberately and only for these six.
 *
 * The eighteen shipped `circle-` icons that stop at 7 of ink are not evidence
 * against it: their glyphs are marks — a slash, a chevron, three dots — and a
 * mark has no counters to keep open. A letter does.
 */
const RING_CLEARANCE = new Set([
  'circle-dollar-sign', 'circle-euro', 'circle-pound-sterling',
  'circle-japanese-yen', 'circle-indian-rupee', 'circle-swiss-franc',
  // The badge is a frame too, and its well is 8.06 at the notches against the
  // circle's 9: the dollar is the one circled mark that clears it by the
  // letterform's 1 (1.51); the euro (0.79), pound, yen, rupee and franc fall
  // short and are not drawn. 10 Sep 2026.
  'badge-dollar-sign',
  // The money bag is a frame as well: its body holds the badge's dollar at 0.65,
  // clearing the outline by the letterform's 1; held to 2 it fits at 0.5 and the
  // S closes. 28 Sep 2026.
  'money-bag-dollar-sign',
]);
/**
 * The dice, whose pips are 3 across with 1.75 between pips and walls.
 *
 * At the house 2 a row of three beads in the box caps at 8/3 (see DOT_SIZES),
 * and that is what shipped until 17 Sep 2026. Zafar asked for 3 knowing the
 * cost and called it an exception: the 16 units inside the box take three pips
 * of 3 and four equal gaps of 1.75. `dice-6-horizontal` keeps 2 between its two
 * rows. Pips of one die are not separate objects to tell apart, they are one
 * count, so the gap reads as rhythm rather than as crowding.
 */
const PIP_GAP = new Set(['dice-1', 'dice-2', 'dice-3', 'dice-4', 'dice-5', 'dice-6', 'dice-6-horizontal']);
const COINCIDENT = 0.1;
/** Slack for the spacing measurement itself. Distance is taken between chords
 *  standing in for curves, so an exact 2-unit gap measures a shade under it. */
const GAP_TOL = 0.02;

/**
 * Corner radii the set actually draws, in grid units.
 *
 * These are the house values, not the guide's. The other set specifies 2 for shapes of
 * 8 units or more and 1 below that; this set runs rounder — 3 for containers,
 * 4 for panels — and does so consistently across hundreds of corners, so it
 * reads as a deliberate voice rather than drift. What this rule catches is a
 * corner that misses the ladder: a 3.92 or a 4.14 is nobody's decision, it is a
 * shape that was nudged off the grid.
 */
const CORNER_RADII = [0.5, 1, 1.5, 2, 3, 4, 5];
const RADIUS_TOL = 0.05;
/** Corners a style derives from the stroke drawing's painted contour rather than draws; see the RADIUS rule. */
const DERIVED_RADII = {
  caravan: [2.5], cigarette: [2.5], 'cigarette-off': [2.5], 'ev-charger': [2.5], vault: [2.5], 'coffee-pot': [4.58],
  // 2.5.0: r = 1.5 corners grown by the stroke's half (bus-front's body, desk-office's pedestal),
  // and ev-charger-off inherits ev-charger's
  'bus-front': [2.5], 'desk-office': [2.5], 'ev-charger-off': [2.5],
  // 2.9.0: the same growth, chef-hat's band corners and bow-tie's knot
  'bow-tie': [2.5], 'chef-hat': [2.5],
  // 3.0.0: the same growth on r = 1.5 corners (the martini bowl's point, the screwdriver handle's
  // end, the ice skate's heel and toe, the jacket's hem), and the armchair's r = 5 back grown to 6
  martini: [2.5], screwdriver: [2.5], 'ice-skate': [2.5], jacket: [2.5], armchair: [6],
  // 3.1.0: the same growth on r = 1.5 corners, the gun's grip and the scroll's curls
  gun: [2.5], scroll: [2.5],
  // 4.1.0: the same growth, the end of the barrier's arm
  'barrier-gate': [2.5],
};

/**
 * The user figure's shoulders, a dome of two r = 6 quarter arcs (7 on the painted edge the plates and
 * fill follow), drawn and not derived. Sharp's squared feet always put a straight side under the arc,
 * so its half warned here 92 times as shipped; the rounded half met a curved foot, which this rule does
 * not read. On 26 Nov 2026 the rounded half took a 1-unit straight side too (shoulders 9 to 10, so the
 * figure stands 20 tall and centres on whole pads), and both now run the arc between two straight
 * edges, the shape of a filleted corner. It is the shoulder's curve, one in every member, not a box
 * corner off the ladder.
 */
const SHOULDER_RADII = [6, 7];
const SHOULDER = new Set(['user', 'users', 'user-alert', 'user-arrow-left', 'user-arrow-right', 'user-check',
  'user-cog', 'user-cursor', 'user-heart', 'user-key', 'user-list', 'user-lock', 'user-message', 'user-minus',
  'user-pen', 'user-plus', 'user-search', 'user-shield', 'user-sparkles', 'user-unlock', 'user-voice', 'user-x',
  'user-zap',
  // 3.3.0: user's figure verbatim under a mortarboard, and with a note in the sign box.
  'student', 'user-music',
  // 4.1.0: user-arrow-left's figure verbatim, with an arrow each way in the sign box.
  'user-arrow-left-right']);

/**
 * Dot sizes, in painted diameter. The radius ladder's counterpart for circles.
 *
 * Three roles, and the size is what says which:
 *
 *   2  mark   punctuation on a glyph — an exclamation's period, the tittle of
 *             `info`, a signal's origin. One stroke width, so it reads as a
 *             thickening of the drawing's own line.
 *   3  bead   a dot that is its own element — an ellipsis dot, `tag`'s eyelet,
 *             `lock`'s keyhole, a cart wheel too small to show a hole.
 *   8  node   a dot as an object or badge — a git node, `bell-dot`'s badge. Drawn
 *             as an r=3 ring, because a solid 8 is a blob and would collapse the
 *             stroke/fill axis. It is the 6-unit modifier box painted with the
 *             house stroke, which is where the number comes from.
 *
 * Only the filled sizes are checked. A node is a stroked circle, indistinguishable
 * by measurement from any other small ring — a truck wheel, a compass bezel — so
 * enforcing it here would fire on drawings that are not dots at all.
 *
 * The middle value is not a third size. A bead packed into a box is capped by its
 * wall and neighbour gaps: for three in a row inside a 20-unit body, A >= 6 + d/2
 * and A <= 10 - d collapse to 1.5d <= 4, so d <= 8/3. That is where the contained
 * `more-*` dots sit — a bead at its ceiling, not a free choice. The dice sat there
 * too until 17 Sep 2026, when they took the full bead of 3 at gaps of 1.75 on
 * Zafar's word (see PIP_GAP).
 *
 * 4 is the bare ellipsis: `more-horizontal` and `more-vertical` came back from
 * Zafar on 16 Sep 2026 with r=2 dots, three beads that are the whole glyph and
 * so read at the weight of a 2-unit line rather than as punctuation on one.
 */
const DOT_SIZES = [2, 8 / 3, 3, 4];
const DOT_TOL = 0.05;
/**
 * A bead at its ceiling in a box whose walls are not the 20-unit body's.
 *
 * `house-percent` stands its two beads between a wall, the roof and the floor, with the slash between
 * them. Two units to each of those leaves the beads `10 - d` apart across and `7.46 - 0.73d` down, and
 * half of that diagonal has to hold `d/2 + 3` (the bead, the gap and half the slash), so `d <= 2.89`.
 * The percent's full bead of 3 stands 1.88 from its slash there. Drawn at 2.8, and held to it.
 */
const DOT_CAP = { 'house-percent': 2.8 };
/**
 * Above this a filled circle is a drawn object rather than a dot — `map-pin`'s
 * knocked-out hole, `circle-user`'s head, a flower's petal — and it answers to
 * the drawing it belongs to rather than to this ladder. Just past the ellipsis
 * bead, so its 4 still measures as a dot.
 */
const DOT_MAX = 4.5;
/** Geometry tolerance in grid units. Cubic-extremum solving lands a few parts
 *  per million off exact integers; anything under a thousandth of a unit is far
 *  below what a 24px grid can express, let alone render. */
const EPS = 1e-3;
/** Tolerance for comparing one style's bounds against another's. Looser than EPS:
 *  a solid built by offsetting and unioning strokes lands a few thousandths off the
 *  outline it derives from. 0.05 units is invisible at any render size while still
 *  catching the real failure, which is off by a full stroke width (2 units). */
const SIZE_TOL = 0.05;

/** Duotone secondary layer opacity. Raised from 0.2 on 8 Aug 2026 — at 0.2 the
 *  muted layer was too faint to read as a second tone on light backgrounds. */
const SECONDARY_OPACITY = 0.4;

const c = (n, s) => `\x1b[${n}m${s}\x1b[0m`;

/**
 * Painted diameters of the filled circles in a drawing.
 *
 * A filled circle paints its own width, so the diameter is the measurement — no
 * stroke to add. Circularity is tested against the subpath's own samples rather
 * than trusted from the command list, since a circle here is four cubics and
 * nothing declares itself round.
 */
function dotSizes(src) {
  const out = [];
  for (const m of src.matchAll(/<path\b([^>]*)\/>/g)) {
    const tag = m[1];
    if (!/fill="currentColor"/.test(tag)) continue;
    const d = tag.match(/ d="([^"]+)"/)?.[1];
    if (!d) continue;
    for (const s of subpaths(d, 32).subs) {
      if (!s.closed) continue;
      const w = s.max[0] - s.min[0], h = s.max[1] - s.min[1];
      if (Math.abs(w - h) > 0.02 || w >= DOT_MAX) continue;
      const cx = (s.min[0] + s.max[0]) / 2, cy = (s.min[1] + s.max[1]) / 2;
      let lo = Infinity, hi = 0;
      for (const [x, y] of s.pts) {
        const r = Math.hypot(x - cx, y - cy);
        lo = Math.min(lo, r); hi = Math.max(hi, r);
      }
      if (hi - lo > 0.02 * hi + 0.01) continue; // a rounded square, not a circle
      // A straight-sided square samples only at its corners, which all sit at
      // one radius, so it passes the test above; its diameter is not its width.
      if (Math.abs(lo + hi - w) > 0.05) continue;
      out.push(lo + hi);
    }
  }
  return out;
}

/**
 * Is every painted shape here a dot?
 *
 * Both filled dot sizes are drawn as filled circles, so a glyph that is nothing
 * but dots carries no stroke anywhere — `more-horizontal` is three beads and no
 * line. That is not the filled silhouette SOLID exists to catch: there is no
 * outline being skipped, because there is no shape to outline, only points.
 */
function onlyDots(src) {
  const paths = [...src.matchAll(/<path\b([^>]*)\/>/g)];
  if (!paths.length) return false;
  let dots = 0;
  for (const [, tag] of paths) {
    const d = tag.match(/ d="([^"]+)"/)?.[1] ?? '';
    dots += subpaths(d).subs.length;
  }
  return dots > 0 && dotSizes(src).length === dots;
}

// A prefix counts as a container only off the list lib/icons.ts reads: `square-pen` and 2.5.0's
// `square-sparkles` wear the prefix over a base that exists and are drawings of their own.
const NOT_CONTAINERS = new Set(JSON.parse(readFileSync(new URL('../lib/icon-not-containers.json', import.meta.url), 'utf8')).names);
const container = (name) =>
  NOT_CONTAINERS.has(name) ? 'bare' : name.startsWith('circle-') ? 'circle' : name.startsWith('square-') ? 'square' : 'bare';

/**
 * Level indicators: glyphs whose whole job is to show a partial state.
 *
 * `circle-quarter`'s outline IS a 7x7 wedge sitting in one corner, and its
 * solid IS the whole disc — that is the icon, not a drawing error. `signal-low`
 * is one lit bar of three, so it is 16 units off-centre by design. Three rules
 * assume a glyph fills its canvas and that every style covers the same ground,
 * and all three are wrong here:
 *
 *   CONSISTENCY  the solid legitimately covers far more than the outline
 *   CENTERING    a partial state is meant to sit off to one side
 *   OPTICAL      a quarter is meant to be a quarter of the size
 *
 * Everything else still applies — they are held to the same paint, padding,
 * spacing and coverage rules as any other icon.
 */
// tally-1 to tally-4 (2.0.0) are tally-5's strokes counted from the left, as signal's bars light:
// centred, tally-1 would be pipe and tally-2 two bars. tally-4 centres on its own but, like the rest,
// is tally-5 less its gate, so it keeps tally-5's 16 rather than standing 22 as a vertical glyph.
// chevrons-up-1, -2 and chevrons-down-1, -2 (2.0.0) are the three-chevron levels' partial states,
// each chevron where it stands in the three: up fills from the bottom, down from the top.
const LEVEL = /^(?:circle-|square-)?(?:full|half|quarter|three-quarter)$|^signal-(?:low|medium|high)$|^wifi-(?:low|medium)$|^volume-low$|^tally-[1-4]$|^chevrons-(?:up|down)-[12]$/;   // volume-low is signal-low's case: one wave instead of two, and wifi-* is signal's ladder drawn as arcs
const isLevel = (name) => LEVEL.test(name);

/**
 * The complete state of a level family, which is the one duotone allowed to
 * carry nothing muted: every element is lit by definition, so there is nothing
 * left to reduce.
 *
 * `signal` and `wifi` are the whole ladder. Their partial states — `signal-low`,
 * `-medium`, `-high` and `wifi-low`, `-medium` — *do* mute their unlit units, so
 * they are deliberately not exempt: a missing muted layer on one of those is a
 * real defect.
 *
 * Kept separate from LEVEL and applied only to DUOTONE. LEVEL also waives
 * OPTICAL, CENTERING and CONSISTENCY, and both full states are full-size
 * drawings that should still answer to all three.
 */
const FULL_LEVEL = /^(?:signal|wifi)$/;

/**
 * Chevrons are exempt from the optical floor.
 *
 * The floor measures the centreline diameter, so a lone chevron only ever
 * spans its own width — it has no depth to borrow from. Clearing 15.5 would
 * mean a chevron 13.5 wide, and two of those pointing apart no longer read as
 * two chevrons: the ends close up and `chevrons-up-down` becomes a diamond.
 * Since every chevron-* icon is built from one repeated unit, the unit is
 * sized by the tightest case, which is that facing-apart pair. 12 wide is the
 * largest unit that survives it, and the whole family uses it. The counted
 * levels (`chevrons-up-1` to `-3`, 2.0.0) stack the same unit, so the three
 * stand 20 tall by the unit's own pitch, not by the vertical band.
 */
const CHEVRON = /^chevrons?-(?:up|down|left|right)(?:-(?:down|right|up))?(?:-[1-3])?$/;

/**
 * Icons whose container is deliberately open on one side.
 *
 * `navigation`'s frame is an arc that stops short of the bottom, and that gap
 * is the drawing, not a shape left unfinished. (`cursor-gauge` was the other
 * one; it turned out to be the same icon and was folded into this one.)
 *
 * Two rules read that gap as a defect, because both infer the drawing's extent
 * from its bounding box:
 *
 * - CONSISTENCY assumes a fill is the outline filled to its own edge, which
 *   holds only when the outline already encloses the shape. A solid built from
 *   an open arc has to close it, so it covers more ground than the outline.
 * CENTERING used to be exempted here too, on the argument that the eye
 * completes the arc where the box cannot. That was wrong twice over: the box is
 * what sits in a row of neighbours, and `square-navigation` was even all along,
 * so the exemption only ever covered `circle-navigation` being 22 wide and 20
 * tall. Zafar called it on 6 Sep 2026 and the drawing moved a unit down, which
 * is all it needed — 1 2 23 22, even on both axes. CENTERING now applies here
 * like anywhere else.
 *
 * Named explicitly so nothing else inherits either exemption by accident. The
 * failures these rules exist to catch — a *smaller* fill, a glyph genuinely
 * shoved into a corner — are unaffected.
 */
const OPEN_CONTAINER = /^(?:circle-|square-)navigation$/;

/**
 * The dashed level indicators, the level family drawn on a dashed container.
 *
 * In the solid family the wedge is already filled in every style (`circle-half`'s
 * stroke IS a solid wedge, not an outline) because a progress indicator has to
 * show a filled portion to read as progress. What the styles actually vary is
 * the container: stroke has none, two-tone and duotone mute a disc behind the
 * wedge, fill draws the ring around it. A dashed container is a stroke by
 * definition, so their fill adds nothing and ships as a copy of the stroke.
 *
 * Read with `LEVEL` by RADIUS: their filled styles' inner solids carry 2.5 by
 * the same arithmetic. They used to be excused a missing fill as well; since
 * parity COVERAGE asks them for every style like any other name.
 */
const DASHED_LEVEL = /^(?:circle|square)-dashed-(?:full|half|quarter|three-quarter)$/;

const findings = [];
const add = (sev, rule, icon, msg) => findings.push({ sev, rule, icon, msg });

/**
 * Every drawn element as a flattened outline plus how far its paint reaches
 * past that outline — half a stroke width, or nothing when the shape is filled.
 *
 * Spacing has to be judged between painted edges rather than between the paths,
 * because a 2-unit stroke puts a whole unit of ink on each side of its own line:
 * two paths three units apart leave only one unit of daylight.
 */
function elements(src) {
  const rootStroked = /stroke="currentColor"/.test(src);
  const sw = parseFloat(src.match(/stroke-width="([\d.]+)"/)?.[1] ?? '2');
  const cap = src.match(/stroke-linecap="([a-z]+)"/)?.[1] ?? 'butt';
  const out = [];
  for (const m of src.matchAll(/<path d="([^"]+)"([^/>]*)\/>/g)) {
    const stroked = /stroke="none"/.test(m[2]) ? false : rootStroked;
    // A single `reach` describes a round cap exactly and a butt one only across
    // the line: at a free end a butt cap paints nothing past the endpoint, so
    // subtracting the half-width there invents a unit of daylight that is not
    // in the drawing. `alert` reported 1.00 between its stem and its dot, for a
    // gap that measures 2.00 on the canvas and 2.00 on its rounded sibling.
    // Trimming the free ends back by the half-width and keeping the reach puts
    // the paint where it actually is, exact except at the cap's two corners.
    const subs = subpaths(m[1], 48).subs;
    // A path that names its own width paints that, not the root's: the
    // file-format labels are 1.5 under a 2 outline (3.5.0), and reading them
    // at 2 took half a unit off every gap between their letters.
    const w = parseFloat(m[2].match(/stroke-width="([\d.]+)"/)?.[1] ?? sw);
    out.push({
      polys: stroked && cap === 'butt' ? trimFreeEnds(subs, w / 2) : subs.map((x) => x.pts),
      reach: stroked ? w / 2 : 0,
      filled: /fill="currentColor"/.test(m[2]),
    });
  }
  for (const m of src.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"([^/>]*)\/>/g)) {
    const cx = +m[1], cy = +m[2], r = +m[3];
    const pts = [];
    for (let i = 0; i <= 256; i++) {
      const a = (i / 256) * 2 * Math.PI;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    const stroked = /fill="currentColor"|stroke="none"/.test(m[4]) ? false : rootStroked;
    out.push({ polys: [pts], reach: stroked ? sw / 2 : 0, filled: /fill="currentColor"/.test(m[4]) });
  }
  return out;
}

/**
 * Which optical shape a drawing reads as, from the ink in its box's corners.
 *
 * Fullness cannot tell a round form from a merely sparse one — a drawing of four
 * corner brackets empties its box exactly as a disc does. What separates them is
 * whether the ink reaches the CORNERS, and that measurement is cleanly bimodal
 * across the set: 104 icons sit at 1.5-2.0, which is what a rounded square's
 * r=4 ink corner leaves, and 129 at 4.5-5.0, which is r(sqrt2 - 1) for a disc of
 * r=11. Nothing legitimate falls between, so the thresholds are the measurement
 * rather than a judgement.
 *
 * Returns null for a drawing that reads as neither — a diagonal, a loose
 * arrangement of strokes — which is held to the spread floor instead, since a
 * bounding box understates those by a third.
 */
function opticalShape(els, g) {
  const x0 = 24 - g.pads.right - g.width, y0 = 24 - g.pads.bottom - g.height;
  const corners = [[x0, y0], [x0 + g.width, y0], [x0, y0 + g.height], [x0 + g.width, y0 + g.height]];
  const reach = corners.map(([cx, cy]) => {
    let best = Infinity;
    for (const e of els)
      for (const poly of e.polys)
        for (const [px, py] of poly) best = Math.min(best, Math.max(0, Math.hypot(px - cx, py - cy) - e.reach));
    return best;
  });
  const hi = Math.max(...reach), lo = Math.min(...reach);
  const ratio = g.width / g.height;
  if (ratio > 1.12) return 'horizontal';
  if (ratio < 1 / 1.12) return 'vertical';
  if (hi <= 2.2) return 'square';
  if (hi >= 3.8 && hi <= 5.4 && hi - lo <= 1.5) return 'circle';
  return null;
}

/** Is `inner` sitting on top of a filled `outer` rather than beside it? */
function layered(outer, inner) {
  if (!outer.filled) return false;
  return outer.polys.some((o) => inner.polys.every((p) => p.length && contains(o, p[0])));
}

async function main() {
  if (!existsSync(ICONS)) { console.error('No icons/ — run: node pipeline/build.mjs'); process.exit(1); }

  const set = new Map(); // name -> { styles:Set, geom:{} }

  for (const corners of CORNERS) {
  for (const style of STYLES) {
    const dir = iconsDir(corners, style);
    if (!existsSync(dir)) continue;
    for (const file of (await readdir(dir)).filter((f) => f.endsWith('.svg')).sort()) {
      const name = file.replace(/\.svg$/, '');
      const key = qualify(corners, name);
      const src = await readFile(join(dir, file), 'utf8');
      const id = qualify(corners, `${style}/${name}`);

      if (/stroke="(?!currentColor|none)[^"]+"/.test(src) || /fill="(?!none|currentColor)[^"]+"/.test(src))
        add('error', 'COLOR', id, 'hardcoded paint — must be currentColor');
      if (src.includes('preserveAspectRatio'))
        add('error', 'EXPORT', id, 'preserveAspectRatio present — icon can distort');
      if (/\sid="/.test(src) || /<g[\s>]/.test(src))
        add('error', 'EXPORT', id, 'layer ids or group wrappers survived normalization');
      // A primitive renders fine, but it is a second kind of shape every
      // consumer has to handle, and rare enough that most won't.
      {
        const prims = [...src.matchAll(/<(circle|rect|ellipse|line|polyline|polygon)\b/g)]
          .map((m) => m[1]);
        if (prims.length)
          add('error', 'EXPORT', id, `unflattened ${[...new Set(prims)].join(', ')} — every shape must be a <path>`);
      }
      if (src.includes('stroke=') && !src.includes('stroke-linejoin'))
        add('error', 'JOIN', id, 'stroked icon without stroke-linejoin');

      // One shape, one job. A duotone's muted plate and its full-strength
      // outline share geometry but are different things, and a consumer cannot
      // restyle, recolour or animate a tone that isn't its own element.
      {
        const rootStroked = /stroke="currentColor"/.test(src);
        for (const m of src.matchAll(/<path([^>]*)\/>/g)) {
          const a = m[1];
          const fills = /fill="(?!none)[^"]+"/.test(a);
          const strokes = rootStroked && !/stroke="none"/.test(a);
          if (fills && strokes) {
            add('error', 'LAYERS', id, 'a shape carries both fill and stroke — split the tones into separate paths');
            break;
          }
        }
      }

      // Two-tone and duotone must both be two tones at the agreed secondary
      // opacity. Two-tone is the outline with a muted plate behind it; duotone
      // is the plate with the detail on top and no outline. Same paint rule,
      // so the same check runs over both.
      if (style === 'duotone' || style === 'two-tone') {
        // A single shape can carry both tones — a reduced fill *and* a full-strength
        // stroke. Count the two channels separately rather than classifying the
        // shape, or the compact one-shape duotone reads as all-muted.
        // Muting can ride on either channel. A glyph with a fillable interior
        // mutes its fill; an open-stroke glyph has no interior, so it mutes one
        // of its strokes instead (double-check greys one tick, keeps the other).
        // Counting only fill-opacity misses the second form entirely.
        let muted = 0, full = 0;
        const opacities = new Set();
        for (const sh of src.matchAll(/<(?:path|circle|rect|ellipse)\b([^>]*?)\/?>/g)) {
          const a = Object.fromEntries([...sh[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
          const hasFill = a.fill && a.fill !== 'none';
          const hasStroke = a.stroke !== 'none'; // absent means inherited from root
          const fo = a['fill-opacity'] ? parseFloat(a['fill-opacity']) : 1;
          const so = a['stroke-opacity'] ? parseFloat(a['stroke-opacity']) : 1;
          if (hasFill) { if (fo < 1) { muted++; opacities.add(fo); } else full++; }
          if (hasStroke) { if (so < 1) { muted++; opacities.add(so); } else full++; }
        }
        // A duotone with nothing muted is a mistake everywhere except the
        // complete state of a level family — every bar lit, nothing left to
        // reduce — and dropping that variant would break a consumer switching
        // style across levels. Named in FULL_LEVEL rather than waved through
        // with a warning, so that anything else losing its muted layer is still
        // reported instead of joining a line of accepted noise.
        if (muted === 0 && !FULL_LEVEL.test(name))
          add('warn', 'DUOTONE', id, 'no reduced-opacity layer — only the complete state of a level family may do this');
        // An all-muted drawing used to be an error, and for two-tone it still is:
        // that style is defined by an outline standing over a plate. Duotone
        // greys ONE element and leaves the rest full strength, which needs the
        // drawing to separate into elements at all. Where it does not — x,
        // percent, more-*, scan, sliders-* — the whole glyph goes muted, and
        // that is the agreed fallback under the parity rule (every name owes
        // every style), not a defect. 287 duotones sit here deliberately.
        else if (full === 0) add(style === 'two-tone' ? 'error' : 'warn', 'DUOTONE', id,
          style === 'two-tone' ? 'every layer is reduced — a two-tone needs its outline at full strength'
            : 'every layer is reduced — the single-element fallback; check the drawing has no element to split');
        for (const op of opacities)
          if (Math.abs(op - SECONDARY_OPACITY) > 1e-9)
            add('error', 'DUOTONE', id, `secondary opacity ${op} — the set uses ${SECONDARY_OPACITY} (stale export?)`);
      }

      let g;
      try { g = inspect(src, id); } catch (e) { add('error', 'PARSE', id, e.message); continue; }
      if (!g) { add('error', 'PARSE', id, 'no measurable geometry'); continue; }

      if (g.viewBox !== '0 0 24 24') add('error', 'VIEWBOX', id, `viewBox is "${g.viewBox}", expected "0 0 24 24"`);
      if (g.hasArc) add('warn', 'ARC', id, 'uses arc commands — bounds are approximated');
      const floor = padFloor(corners);
      if (g.minPad < floor - EPS)
        add('error', 'PADDING', id, `padding ${g.minPad.toFixed(2)} < ${floor.toFixed(2)} (geometry too close to the edge)`);
      if (g.skew > MAX_SKEW + EPS && !isLevel(name))
        add('warn', 'CENTERING', id, `off-centre by ${g.skew.toFixed(3)} units`);

      // MAX_SKEW's unit of slack exists for extents that are genuinely odd, and
      // it was being read as a licence to park a spare unit anywhere: the
      // map-pin compounds shipped 2 and 1 at a skew of exactly 1, silently.
      // An even extent can always be centred, so for one there is no slack at
      // all — and where the padding is uneven the fault is usually the extent
      // rather than the placement. See "A linter threshold is a floor, not a
      // target" in SKILL.md.
      // MAX_SKEW's unit of slack was being read as a licence to park a spare
      // unit anywhere. The set's actual standard is exact symmetry, so this
      // tier asks for it: opposing paddings equal, no allowance. An odd extent
      // is not a defence — 21 units centres perfectly well on half-units — and
      // where it cannot, the extent is the thing to fix, not the placement.
      //
      // The tolerance is 0.05 rather than EPS because `plus` sits 0.01 out on a
      // known rounding artefact and fillet tangents quantise at a similar
      // scale. A real placement error is a whole unit, so nothing is missed in
      // between.
      if (!isLevel(name) && !SKEW_KNOWN.has(name)) {
        for (const [axis, a, b] of [
          ['horizontally', g.pads.left, g.pads.right],
          ['vertically', g.pads.top, g.pads.bottom],
        ]) {
          // A squared cap on one side and not the other is a difference the
          // drawing did not make: sharp keeps the rounded placement and moves
          // each free end out along its own tangent, so an arrowhead pointing
          // left puts CAP_CORNER of extra box on the left and none on the
          // right. Allowed once, so a genuinely off-centre sharp drawing still
          // reports.
          if (Math.abs(a - b) > 0.05 + (corners === 'sharp' ? CAP_CORNER : 0))
            add('warn', 'CENTERING', id,
              `${axis} ${a.toFixed(2)} vs ${b.toFixed(2)} — opposing padding must be equal`);
        }
      }

      const band = BANDS[container(name)];
      const size = Math.max(g.width, g.height);
      // The floor asks whether a glyph reads big enough, so it measures the
      // drawing's true extent — a diagonal arrow at 14x14 spans 19 along its own
      // axis. The ceiling asks whether it overflows the canvas, which is a
      // question about the box.
      const els0 = elements(src);
      const reach = Math.max(0, ...els0.map((e) => e.reach));
      const spread = diameter(els0.flatMap((e) => e.polys.flat())) + 2 * reach;
      // The shape a drawing reads as decides the size it is held to; only a
      // drawing that reads as none of them falls back to the floor-and-ceiling
      // band, which is all a diagonal or a loose stroke arrangement can answer.
      const shape = container(name) === 'bare' ? opticalShape(els0, g) : null;
      if (isLevel(name)) { /* a partial state is meant to be partial */ }
      else if (CHEVRON.test(name)) { /* sized by the facing-apart pair — see CHEVRON */ }
      else if (shape && !SIZE_KNOWN.has(name) && !PRODUCT_KNOWN.has(name) && !OPEN_CONTAINER.test(name)) {
        const [tw, th] = SHAPE_SIZES[shape];
        // Twice CAP_CORNER, because a drawing can carry a diagonal free end at
        // each extreme of an axis: `arrow-down-narrow-wide` measures 22.83 for
        // the 22-unit glyph its rounded sibling draws exactly.
        const sizeTol = SIZE_TOL + (corners === 'sharp' ? 2 * CAP_CORNER : 0);
        for (const [axis, got, want] of [['wide', g.width, tw], ['tall', g.height, th]])
          if (want !== null && Math.abs(got - want) > sizeTol)
            add('warn', 'OPTICAL', id,
              `${got.toFixed(2)} units ${axis} — a ${shape} icon is drawn ${want}` +
              (NARROW.has(name) ? ' (narrow: 16 on the short axis)' : ''));
      } else if (SIZE_KNOWN.has(name) && (onlyDots(src) || PUNCTUATION.has(name))) {
        // A drawing of nothing but ladder dots is sized by the ladder: `dot` is
        // one bead, 4 across, and no floor for a glyph's reach applies to it.
      } else if (spread < band[0] - EPS - (corners === 'sharp' ? 2 * (1 - CAP_CORNER) : 0))
        // A sharp diagonal end is cut back to its disc box, so its chisel face
        // sits 1 - 0.414 short of where the disc's tip reached along the arm;
        // a drawing read along its diagonal (`x`) spans up to 1.17 less than
        // its rounded sibling while painting the same box.
        add('warn', 'OPTICAL', id, `spans ${spread.toFixed(2)} units — below the ${band[0]} floor for ${container(name)} icons`);
      else if (size > band[1] + EPS)
        add('warn', 'OPTICAL', id, `${size.toFixed(2)} units wide — above the ${band[1]} ceiling for ${container(name)} icons`);

      // Clear space, measured at two different granularities because the two
      // failures mean different things.
      //
      // A *gap* under 2 units is wrong wherever it appears, so it is measured
      // between subpaths. Whether the three bars of a signal indicator ship as
      // three <path>s or one with three subpaths is a grouping decision; the
      // daylight between them is the same either way.
      //
      // *Overlapping* ink is only wrong between separate elements. Within one
      // element it is almost always a deliberate join — an arrow's head meets
      // its own shaft — so measuring overlap per subpath just reports the
      // drawing back at you.
      //
      // Only the tightest pair is reported: an icon that crowds in one place
      // usually crowds in several, and listing every pair buries the icon that
      // needs redrawing.
      const els = elements(src);
      const parts = els.flatMap((e) => e.polys.map((p) => ({ ...e, polys: [p] })));

      // The tightest gap in [lo, hi), or null. The ceiling is a bound as well
      // as a filter: a pair whose boxes already stand clear of it, or of the
      // tightest pair found so far, cannot be the answer and is not measured.
      const closest = (list, lo, hi) => {
        const boxes = list.map((e) => box(e.polys.flat()));
        let best = null;
        for (let i = 0; i < list.length; i++) {
          for (let j = i + 1; j < list.length; j++) {
            const floor = boxFloor(boxes[i], boxes[j]) - list[i].reach - list[j].reach;
            if (floor >= (best === null ? hi : Math.min(hi, best))) continue;
            let centre = Infinity;
            for (const a of list[i].polys)
              for (const b of list[j].polys) centre = Math.min(centre, minGap(a, b));
            if (centre <= COINCIDENT) continue; // crossing, or drawn one over the other
            if (layered(list[i], list[j]) || layered(list[j], list[i])) continue;
            const gap = centre - list[i].reach - list[j].reach;
            if (gap >= lo && gap < hi && (best === null || gap < best)) best = gap;
          }
        }
        return best;
      };

      const overlap = closest(els, -Infinity, -EPS);
      const wantGap = RING_CLEARANCE.has(name) ? 1 : PIP_GAP.has(name) ? 1.75 : MIN_ELEMENT_GAP;
      const gap = closest(parts, -EPS, wantGap - GAP_TOL);
      if (overlap !== null)
        add('warn', 'SPACING', id, `elements overlap by ${(-overlap).toFixed(2)} units`);
      else if (gap !== null)
        add('warn', 'SPACING', id, `${gap.toFixed(2)} units between elements — the guide asks for ${wantGap}`);

      const offLadder = new Set();
      for (const m of src.matchAll(/<path d="([^"]+)"/g))
        for (const { radius } of roundedCorners(m[1])) {
          if (PRODUCT_KNOWN.has(name)) continue;
          // A level indicator's duotone/fill inner solid is the stroke
          // drawing's painted contour, so its corners sit at r+1 of the
          // stroke's r=1.5 — 2.5 by arithmetic, not by drift. Derived, not
          // drawn: the ladder measures decisions, and this one is a
          // consequence. (2026-08-30, the family re-run.)
          if (style !== 'stroke' && (isLevel(name) || DASHED_LEVEL.test(name)) && Math.abs(radius - 2.5) <= RADIUS_TOL)
            continue;
          // A badged drawing's plate turns around the badge on the clearance
          // circle, whose radius is arithmetic and not a corner: the badge's
          // ink is 4 across the radius and the guide asks 2 between elements,
          // so the plate keeps 6. On the rounded treatment that arc meets the
          // caps' own r=1 arcs and reads as arc-to-arc; on sharp it meets two
          // butt-cap LINES tangentially, which is the exact shape of a filleted
          // corner and is measured as one. Derived, like the level solids
          // above. (2026-09-06, settings-dot's butt-cap cut.)
          if (style !== 'stroke' && corners === 'sharp' && /-dot$/.test(name) && Math.abs(radius - 6) <= RADIUS_TOL)
            continue;
          // `buildings` puts its low block on r=1.5 and the tower on r=2, so
          // the smaller mass reads lighter. Its plate is that contour offset a
          // unit, which lands the low corners on 2.5 — the level solids' number
          // and the level solids' reason. (2026-09-09, his redrawn skyline.)
          if (style !== 'stroke' && name === 'buildings' && Math.abs(radius - 2.5) <= RADIUS_TOL)
            continue;
          // The 2.3.0 stays drawings take their duotone and fill bodies off the same painted contour,
          // so their r=1.5 corners (the caravan's window, the cigarette's tip, the charger's plug, the
          // vault's door) land on 2.5, and the coffee pot's foot, his own 3.58 bend, on 4.58.
          // Buildings' reason. (2026-10-30, the graduation check.)
          if (style !== 'stroke' && DERIVED_RADII[name]?.some((r) => Math.abs(radius - r) <= RADIUS_TOL))
            continue;
          if (SHOULDER.has(name) && SHOULDER_RADII.some((r) => Math.abs(radius - r) <= RADIUS_TOL)) continue;
          const near = CORNER_RADII.reduce((a, b) => (Math.abs(b - radius) < Math.abs(a - radius) ? b : a));
          if (Math.abs(near - radius) > RADIUS_TOL) offLadder.add(radius.toFixed(2));
        }
      if (offLadder.size)
        add('warn', 'RADIUS', id,
          `corner radius ${[...offLadder].sort().join(', ')} — off the set's ladder (${CORNER_RADII.join(', ')})`);

      const offDot = new Set();
      // A mark drawn as a short diagonal run measures its own box: squared, the
      // signal family's 2-unit mark spans 2√2. Same allowance, same reason.
      const dotTol = DOT_TOL + (corners === 'sharp' ? 2 * CAP_CORNER : 0);
      for (const d of dotSizes(src)) {
        // A stacked chart's fill voids the SMALLER of the two segments its
        // rule divides the body's interior into, rather than painting the rule
        // over a solid where it would be black on black. Those voids come out 2
        // by 2, 2 by 3 and 3 by 2; only the square one is compact enough to be
        // read as a dot, and it measures 2√2 across its own box. It is a
        // segment of a bar, not a dot anybody placed — derived, like the level
        // solids above. (2026-09-10, his picture of what a stacked fill is.)
        if (style !== 'stroke' && /^chart-(column|bar)-stacked$/.test(name)
            && Math.abs(d - 2 * Math.SQRT2) <= dotTol) continue;
        if (![...DOT_SIZES, ...(DOT_CAP[name] ? [DOT_CAP[name]] : [])].some((s) => Math.abs(s - d) <= dotTol))
          offDot.add(d.toFixed(2));
      }
      if (offDot.size)
        add('warn', 'DOT', id,
          `dot ${[...offDot].sort().join(', ')} units across — the ladder is 2 (mark) or 3 (bead), ` +
          '2.67 where a box caps the bead, or 4 for the bare ellipsis');

      if (!set.has(key))
        set.set(key, { corners, name, styles: new Set(), dims: {}, solid: false });
      set.get(key).styles.add(style);
      set.get(key).dims[style] = [g.width, g.height];
      if (style === 'stroke') {
        // A drawing with no stroke anywhere is a solid silhouette. It has no
        // outline to fill, so there is nothing to derive a second or third
        // style from — and it reads as a heavy block beside its neighbours.
        // The set now contains none; see the SOLID rule below. A drawing that is
        // nothing but dots is the one exception, and it is a real one rather than
        // a waiver: a dot is filled at every size on the ladder, so `more-*` has
        // no stroke to carry and no outline anyone declined to draw.
        set.get(key).solid = !/stroke="currentColor"/.test(src) && !onlyDots(src);
      }
    }
  }
  }

  // Coverage, the architecture rule. Every name ships all four styles in both
  // corner treatments: the parity rule (1.0.0), "even at the cost of
  // duplicating the same icon in the same color and same shape". A missing
  // style used to be an error only where the outline measured fillable, which
  // let an open glyph lose its fill, or a name its whole sharp half, with
  // nothing said. Which styles are drawn and which copy the stroke is a drawing
  // decision (pipeline/README.md, *The coverage rule*); that every one exists
  // is checked here.
  const namesIn = { regular: new Set(), sharp: new Set() };
  for (const info of set.values()) namesIn[info.corners].add(info.name);
  for (const [key, info] of [...set].sort()) {
    const { name, corners } = info;
    const other = corners === 'sharp' ? 'regular' : 'sharp';
    if (!namesIn[other].has(name))
      add('error', 'COVERAGE', key, `no ${other} drawing; every name ships both corner treatments`);
    if (!info.styles.has('stroke')) { add('error', 'COVERAGE', key, 'no stroke style — stroke is the base of every icon'); continue; }
    const missing = STYLES.filter((s) => !info.styles.has(s));
    // The stroke style has to be drawn with stroke. A filled silhouette has no
    // outline to derive duotone or fill from, ignores stroke-width, gives the
    // style picker nothing to vary, and reads as a solid block among outlines.
    // `move-*` were the last four; they were dropped rather than redrawn,
    // because a solid double-arrow has no faithful 2-unit-stroke form. Enforced
    // so the next one cannot arrive unnoticed the way those did.
    if (info.solid)
      add('error', 'SOLID', key,
        'stroke style is a filled silhouette with no stroke — draw it as an outline, or let a container carry the solid');

    // A solid is already reported above; no second complaint about the styles
    // it lacks.
    if (missing.length && !info.solid)
      add('error', 'COVERAGE', key,
        `${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} missing; every name ships all four styles, and an open glyph's fill is a copy of its stroke`);

    // Every style of an icon must occupy the same visual bounds. A solid is the
    // outline filled to its stroke's OUTER edge, so it matches the outline exactly
    // — build it from the inner path instead and it lands a full stroke-width small,
    // which reads as a size change when a UI swaps styles.
    const ref = info.dims.stroke;
    if (ref) {
      for (const s of ['two-tone', 'duotone', 'fill']) {
        const d = info.dims[s];
        if (!d) continue;
        const dw = d[0] - ref[0], dh = d[1] - ref[1];
        // A fill is the stroke filled to its outer edge, so it must match exactly —
        // a mismatch there means it was built from the inner path and is a full
        // stroke-width small. A duotone may legitimately be LARGER, because its
        // muted layer can show context the stroke omits (signal-low's empty bars).
        // Larger duotone: warn. Smaller duotone, or any fill mismatch: error.
        // On sharp the stroke carries caps and a solid does not, so a filled
        // style is legitimately shorter by the cap corners its outline sticks
        // out — up to one at each end of an axis. `map-pin-check`'s stroke
        // measures 22.41 against its fill's 22.00, which is that and nothing
        // else. A fill built from the inner path is a whole stroke width small,
        // so the allowance cannot hide one.
        const capSlack = info.corners === 'sharp' ? 2 * CAP_CORNER : 0;
        if (capSlack && dw <= SIZE_TOL && dh <= SIZE_TOL
            && Math.max(-dw, -dh) <= capSlack + SIZE_TOL) continue;
        const duotoneGrew = (s === 'duotone' || s === 'two-tone') && dw >= -SIZE_TOL && dh >= -SIZE_TOL;
        if (isLevel(name)) continue; // the solid shows the whole, the outline a part
        // An open container has to close before it can be filled, and closing
        // it adds area the outline never covered.
        if (OPEN_CONTAINER.test(name) && dw >= -SIZE_TOL && dh >= -SIZE_TOL) continue;
        if (Math.abs(dw) > SIZE_TOL || Math.abs(dh) > SIZE_TOL)
          add(duotoneGrew ? 'warn' : 'error', 'CONSISTENCY', qualify(info.corners, `${s}/${name}`),
            `${d[0].toFixed(2)}×${d[1].toFixed(2)} vs stroke ${ref[0].toFixed(2)}×${ref[1].toFixed(2)} ` +
            `(${dw >= 0 ? '+' : ''}${dw.toFixed(2)}, ${dh >= 0 ? '+' : ''}${dh.toFixed(2)}) — styles must share bounds`);
      }
    }
  }

  if (json) { console.log(JSON.stringify({ findings, icons: set.size }, null, 2)); process.exit(findings.some((f) => f.sev === 'error') ? 1 : 0); }

  const errors = findings.filter((f) => f.sev === 'error');
  const warns = findings.filter((f) => f.sev === 'warn');

  console.log(`\nLinted ${set.size} icon${set.size === 1 ? '' : 's'} across ${STYLES.length} styles\n`);
  for (const group of [['error', 31, errors], ['warn', 33, warns]]) {
    const [label, colour, list] = group;
    if (!list.length) continue;
    console.log(c(colour, `${label.toUpperCase()} (${list.length})`));
    for (const f of list) console.log(`  ${c(colour, f.rule.padEnd(10))} ${f.icon.padEnd(30)} ${f.msg}`);
    console.log();
  }
  if (!findings.length) console.log(c(32, 'Clean.\n'));
  else console.log(`${errors.length} error(s), ${warns.length} warning(s)\n`);

  process.exit(errors.length ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
