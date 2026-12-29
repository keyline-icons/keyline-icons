/**
 * What an icon is called besides its file name, and which shelf it sits on.
 *
 * Both facts are needed in two places — the grid, which filters by them, and
 * the preview panel, which states them — so they live here rather than in
 * either component. The grid used to own the categories; importing them back
 * out of it would have closed a cycle, since the grid imports the panel.
 */

import aliases from "@/lib/icon-aliases.json"
import keywords from "@/lib/icon-keywords.json"

/**
 * The words written on each component set in Figma, baked out by
 * `pipeline/build-keywords.mjs`.
 *
 * Keyed by base name, because one component set there covers all three
 * containers: `square-arrow-down` is described by `arrow-down`'s description or
 * by nothing at all.
 */
const FIGMA_KEYWORDS = (keywords as { keywords: Record<string, string[]> })
  .keywords

/**
 * Categories, matched against the container-stripped base name in order — the
 * first pattern to match wins, so the specific ones lead.
 *
 * Each carries a `blurb`, one sentence naming what is on the shelf. It exists
 * because the Figma catalogue's cards print one under every heading and the
 * Paper cards are built to match them, so the sentence has to live somewhere
 * both can read. Written in the Figma file's own voice: a list of what is
 * there, not a pitch for it.
 *
 * These are curated rather than derived. The name families the set actually has
 * are far too lopsided to be a menu: 26 arrows and 25 git glyphs against thirty
 * families of exactly one.
 */
export const CATEGORIES = [
  // The review shelf is empty, which is its resting state. It is opened by
  // adding a row here that matches the batch by name and sits FIRST, so it
  // beats each icon's real shelf; every name in it is also listed in its real
  // category below, so deleting the row files the whole batch at once with no
  // second edit to forget. That deletion is what "reviewed" means.
  //
  // Last closed on 9 Sep 2026, when Zafar passed the twenty-three of v0.6.0:
  // flame, store, buildings, cpu, graduation-cap, the six books, the wallet,
  // the card's four signs and the seven currency marks with their circled
  // halves. `refresh` and `rotate` sit in Arrows because they are arrow glyphs,
  // whatever they are used for. The anchor is what keeps `git-refresh` in Git.
  //
  // Opened 10 Sep 2026 for the fourteen of v0.7.0: the square bubble and its
  // eight companions, and qr-code, scan, scissors and hourglass; then the first
  // AI leads, 22 Sep 2026, when the sparkle batch graduated: a sparkle
  // compound files by its sparkle, not by what the sparkle sits on (Zafar's
  // call, with the bare `sparkle` and `sparkles` moved in from Actions), so
  // `calendar-sparkles` has to be claimed here before Time takes it on its
  // `calendar` prefix, and the same for the eighty-odd others. The rail and
  // both design files sort shelves by label, so leading changes resolution
  // only.
  //
  // Closed 4 Oct 2026, when Zafar passed 1.6.0's refs batch: the house family and its plurals, the user objects, user-cog's
  // gear on file, folder, database and globe, the badged and arrow clouds, and nine compounds put back on their -plus
  // rows; cloud-minus retired the same day. `house` files beside `home` in Web as its name-to-name twin, the eyewear
  // in Commerce beside the shirt (ahead of Weather, whose `sun` would take sunglasses), the jigsaw piece in Shapes
  // beside the dice.
  //
  // Closed 5 Oct 2026, when Zafar passed 1.7.0: the drawings the other set's names and shadcn/ui's own source asked
  // for that the set did not draw. log-in and log-out file in Arrows beside the bracket arrows, the text-size
  // arrows, the spell check and the bare T in Text beside case-upper, braces and brackets in Math beside the
  // parentheses, regex in Devices beside code, the dot in Shapes, the locate marks in Maps, voicemail in Mail, the
  // heart's pulse, the pill, the plaster, the syringe and the stethoscope in Health, the webcam in Devices, image-off
  // in Media beside image, the telescope in Science, coins in hand in Finance, the notebooks in Stationery, and the
  // gavel, the balances and the signature in Law, a shelf opened for them.
  //
  // Filed 19 Nov 2026, when Zafar passed 2.8.0's search-gap batch (reviewed in Figma only, so no row was opened here):
  // the lasso and the pipette in Art beside the magic wand and the palette, as the tools a design app puts with the paint
  // bucket; solar and solar-panel in Nature beside the turbine, energy rather than weather; the hard hat in Tools; the
  // party popper in Emoji as a reaction; the sticker in Stationery by the sticky notes; the teacher in Education.
  //
  // Filed 24 Nov 2026, when Zafar passed 3.0.0's Notion batch (reviewed in Figma only, so no row was opened
  // here): the armchair, the stairs, the elevator and the escalator, the toaster, the laundry basket and the hair
  // dryer in Home beside the bunk bed; the drinks, the fruit, the cupcake, the teapot and the frying pan in Food
  // & Drink beside the cooking pot, the cracked glass with `wine`; the clothes, the lipstick and the perfume in
  // Commerce beside the shirt; the clarinet, the drum, the clapperboard and the theatre mask in Media beside the
  // guitar and the film; the plants, the mushroom (spotted, so wild) and the volcano in Nature; the card suits,
  // the whistle, the ice skate and the snorkel in Sport beside the chess rook; the stamp in Mail, the cash machine
  // in Finance, the bomb in Actions beside the siren, the crane in Tools beside the hard hat, the helicopter
  // and the fire truck in Transport, and the peace sign and the yin and yang on a shelf of their own. The
  // fractions and the dashed shapes join Shapes, which is why Files' `pen` now stops before `pentagon-`.
  // house-crack stays with `house` in Web, tree-pine-flame with the trees, ship-wheel with the ship.
  //
  // Closed 11 Oct 2026, when Zafar passed 1.8.0: the long arrows a user asked for, the other set's `move-*` row
  // name to name, in Arrows beside `move`, with the short pairs' third and fourth drawings and undo and redo.
  // Zafar's refs batch filed with its families: flame-2 in Actions beside flame, the sparkle compounds and
  // bot-simple in AI, box beside package in Commerce, card-sim and unplug in Devices, diff in Git, the inputs and
  // the I-beam in Text, the nodes and the webhook in Web, and the aspect ratios in Media beside keyframes.
  //
  // Closed 18 Oct 2026, when Zafar passed 2.0.0: his refs drop of 16 Oct and what the review added. The
  // punctuation and align-left-2 and -right-2 in Text; the dash, through-line and u-turn-at-a-line arrows in
  // Arrows; the single braces, brackets and parentheses, parentheses-ellipsis and -x, and tally-1 to tally-5
  // in Math; the chevron levels in Chevrons & Carets; ban-square beside ban in Actions; book-open-2 and
  // library-big in Files; code-panel and the plugs in Devices; the plain hexagon, octagon, triangle and
  // diamond with their dotted frames in Shapes; gallery-thumbnails and play-pause in Media; the new lists in
  // Layout; map-pin-2 in Maps, nfc in Web and workflow in Diagrams. zap, star and dot keep their shelves and
  // gain their circle and square forms. Actions now wants a hyphen after `octagon`, so the plain one files
  // in Shapes while octagon-x and octagon-alert stay.
  // The machine that thinks: the bots, the brain wired to a circuit and the
  // brain turning a cog. The bare `brain` is an organ and goes to Health,
  // which is why this is anchored on the two names rather than on `brain`.
  {
    label: "AI",
    // `bot-plus` joined on 9 Dec 2026 (3.4.0), anchored beside the other bot signs.
    // `sparkle-off`, `orb-wave` and `orb-infinity` joined on 15 Dec 2026 (3.8.0): the sparkle struck
    // off beside the sparkle, and the voice assistant's orb with a wave and with a loop in it.
    // `bot-check` and `bot-zap` joined on 29 Dec 2026 (4.2.0), and thirty-two more sparkles on their last word.
    match: /^(?:orb-infinity|orb-wave|sparkle-off)$|(^|(?<!bubbles)-)sparkles?$|^(bot(-off|-plus|-check|-zap|-circle|-square|-heart|-droplet|-star|-message|-cloud|-simple|-network|-frown)?$|brain-circuit|brain-cog)/,
    blurb:
      "The bots, the brain wired to a circuit and turning a cog, the assistant's orb with a wave and with a loop, the sparkles, one struck off, and everything they mark as AI.",
  },
  // Opened 26 Dec 2026 (4.1.0) with fifty-six drawings swept from what 3D products put on their buttons, twenty-seven
  // of which are 3D themselves. Fifteen shipped ones came over: the box from Commerce, the four solids from Shapes, the
  // three gizmos from Arrows, the perspective plane and the warped grid from Layout, the shader from Art, the scan
  // frame round a box and the visor from Devices, and the scatter chart with a third axis from Charts.
  //
  // It is tried before all of those, whose prefixes (`rotate`, `move`, `grid`, `scan`, `chart-`, `printer`, `square`)
  // would each take one of its names. Every name is anchored for the same reason in the other direction: a `square-`
  // or a `layer-` that is not 3D has to keep falling through. `package` stays in Commerce, a parcel with its tape on.
  // Seven more signs on the box joined on 29 Dec 2026 (4.2.0): three arrows, a check, a cross, a minus and a bolt.
  {
    label: "3D",
    match: /^(?:axis-3d|box|boxes|box-(?:arrow-(?:down|left|right|up)|check|cutaway|dashed|expand|face-(?:left|right|top)|grid|minus|off|plus|rotate-(?:left|right)|search|stage|vertex|x|zap)|chart-scatter-3d|cone|cuboid|cylinder|grid-warp|layer-grid|mesh-triangles|move-3d|normals|nozzle|particles|perspective|printer-3d|pyramid|rotate-3d|scale-3d|scan-box(?:-off)?|shader|square-(?:inset|lattice|stripes)|terrain|vision-pro)$/,
    blurb:
      "The box from every side, turned, cut open, taken apart and marked, a stack of boxes, the solids, the axes and the moves along them, a mesh and its normals, the grid a model stands on, the printer and its nozzle, the patterns that fill a print, terrain, particles, a plane in perspective, a warped grid, a shader, the box in a scan frame, a chart with a third axis and a headset visor.",
  },
  {
    label: "Arrows",
    // `corner-` joined on 22 Sep 2026: an arrow that turns is an arrow, whatever
    // key it stands for. `reply` and `forward` are two of the eight turns and
    // stay in Mail by name; `corner-up-left` and `corner-up-right` are aliases.
    // `square-arrow-in-` joined on 27 Sep 2026: an arrow entering a square
    // through its corner, filed beside the dashed-panel arrows rather than under
    // Shapes, where its first word would otherwise send it. `square-arrow-out-`
    // joined on 1 Oct 2026 (1.5.0): the same square left by the same arrow.
    // `move-` joined on 6 Oct 2026 (1.8.0): the long arrows, filed under the
    // name of the four-way `move` that heads their row in the other set.
    // `undo` and `redo` joined on 11 Oct 2026 (1.8.0): rotate-ccw's arc opened
    // into a turn back, beside it and the u-turns. Anchored, with their -dot.
    // `split` joined on 25 Oct 2026 (2.2.0): one arrow forking into two.
    // `split-2` and `merge` joined on 16 Nov 2026 (2.7.0): the corner-headed fork and the two arrows
    // joining into one, beside `split`.
    match: /^redirect$|^(arrow|bracket-arrow|log-(in|out)$|expand|refresh|rotate|corner-(?!(?:sharp|chamfer|inverted|notch)$)|move(-|$)|square-arrow-in-|square-arrow-out-|(undo|redo)(-dot)?$|split(-2)?$|merge$)/,
    blurb:
      "Direction, movement and resizing, short and long, with the brackets and the arrow into one, u-turns, corner turns, a fork, a merge and dashed panels.",
  },
  // Split out of Arrows on 29 Aug 2026: the sharp matrix doubled every catalog
  // card's cells, and 104 rows, one per name on a card of 60 sets, stopped
  // being one readable shelf. Media, the next-largest card that day, stood at
  // 62 names and was left whole; that count is the bar a new shelf clears.
  {
    label: "Chevrons & Carets",
    match: /^(caret|chevron)/,
    blurb: "Carets, chevrons and their doubled and opposing pairs.",
  },
  {
    label: "Git",
    // `diff` joined on 11 Oct 2026 (1.8.0): what changed between two versions,
    // the plus over the minus. `file-diff` stays with the files.
    match: /^(git-|diff$)/,
    blurb: "Branches, commits, merges and pull requests.",
  },
  {
    // The two containered pens are spelt out rather than caught by a `pen`
    // suffix: they have to land here before Shapes claims them for their
    // `square-` and `circle-` prefixes, the way it claims every other one.
    label: "Files",
    // `pen` carries a lookahead so `pencil-*` falls through to Tools below:
    // a pencil-and-ruler is a drawing instrument, not a document.
    // `book` carries a lookahead of its own: `bookmark` is a web-scoped action
    // and is claimed by Web below, which this category is evaluated before.
    // `newspaper` joined on 28 Sep 2026: a printed page beside the books, not the
    // media shelf's playback and capture. Anchored, so it takes its own name only.
    // The clipboards, `paste` and the floppy disk joined on 1 Oct 2026 (1.5.0):
    // copy, paste and save are what is done to a document, so they sit with
    // `copy` rather than among the actions. `save` is anchored on a hyphen or
    // the end so a `savings-*` would not arrive through it.
    // `bin` carries a lookahead since 25 Oct 2026 (2.2.0): `binoculars` is optics, filed in Science.
    // 2.9.0 (21 Nov 2026) widened both lookaheads: `binary` is code, filed in Devices, and `pentagon`
    // is a shape, filed in Shapes. Each prefix had taken the new name before its own shelf could.
    // `binary` lost its anchor here on 26 Dec 2026 (4.1.0): `binary-tree` is a diagram, filed in Diagrams.
    // `copy` is anchored since 3.3.0 for the same reason: `copyright` is the legal mark, filed in Law.
    match: /^(file|folder|copy(-|$)|paperclip|bin(?!oculars|ary)|archive|book(?!mark)|pen(?!cil|tagon(-|$))|(square|circle)-pen|newspaper$|clipboard|paste$|save(-|$)|library-big$|scroll$)/,
    blurb: "Documents and their formats, folders, books, a scroll, a newspaper, copies, clipboards, the floppy disk, the paperclip and the bin.",
  },
  {
    label: "Time",
    // `alarm-clock` and the two stopwatches joined on 15 Sep 2026. `history`
    // joined on 28 Sep 2026: a clock face with its hands inside an arrow turning
    // back, so it is a clock first; the bare arrow, `rotate-ccw`, stays in Arrows.
    match: /^(?:history-check|history-cog|history-pause|history-x)$|^(calendar|clock|hourglass|alarm-clock|timer|history$)/,
    blurb: "Calendars, clocks, the clock turning back, alarm clocks, stopwatches and the hourglass, with the signs that act on them.",
  },
  // `at` is anchored inside the group because the bare symbol is the whole
  // name: an unanchored `at` would hand this category every future name that
  // merely starts with those two letters. The rest are prefixes, so the
  // compounds each is being drawn towards land here too.
  {
    label: "Mail",
    // `send` is here with `forward` and `reply` rather than in Actions: a
    // paper plane is the verb a message takes, and the family it reads against
    // is the one it is sent from.
    match: /^(message-square|messages-square|mail|message|bell|inbox|reply|forward|send|at$|voicemail(-off)?$|postcard$|hand-bell$|stamp-postage$|thought-bubble$)/,
    blurb: "Envelopes and inboxes, a postcard and a postage stamp, messages, a thought bubble, voicemail, bells and a hand bell, the paper plane and the marks that badge them.",
  },
  {
    // Money, and what carries it. Split out of Commerce on 9 Sep 2026, when
    // Zafar asked why a currency mark was filed under shopping. The seven marks
    // went there on the argument that a shelf of seven reads as a gap beside
    // Media's 63, and that argument is dead: a drawing sits where it belongs
    // whatever the count. So the line is what the drawing IS. A euro, a card
    // and a wallet are money; a cart, a receipt and a parcel are a purchase.
    //
    // Evaluated before Commerce, which would otherwise take `credit-card` and
    // `wallet` on prefixes of its own, and before Actions, whose unanchored `ban`
    // would otherwise take `banknote`.
    label: "Finance",
    // `piggy-bank` is here rather than with the animals: the drawing is a pig,
    // the thing is a money box, and the shelf follows what the thing is. It also
    // has to beat Animals' `pig` below, which it does by sitting earlier.
    // The money bag and the gold bars joined on 28 Sep 2026, from a banking
    // app's menu. `money-bag` is a prefix so its five signs land with it.
    // `card-chip` joined on 20 Oct 2026 (2.1.0): the payment card's chip, beside the card.
    match:
      /^(badge-)?(dollar-sign|euro|pound-sterling|japanese-yen|indian-rupee|swiss-franc|bitcoin|credit-card|card-chip$|wallet|coins|coin$|piggy-bank|banknote|money-bag|gold-bars|hand-coins$|treasure$|atm$)/,
    blurb:
      "The currency marks, the banknotes, the payment cards and their chip, the wallets, the money box, the money bag with its signs, the gold bars, a coin and coins in hand, a treasure chest and the cash machine.",
  },
  {
    // `percent` is here rather than with the marks in Actions: the batch that
    // drew it drew the percent tags with it, and a bare `%` reads as a discount
    // next to `coupon` and `tag`, not as a verb. Its containered forms go to
    // Shapes on their prefix like every other contained glyph.
    //
    // `briefcase` is filed as the third bag, beside `handbag` and
    // `shopping-bag`, not because business is commerce: Files is documents,
    // and one name does not earn a row.
    label: "Commerce",
    // `weight` and `weight-tilde` joined on 20 Oct 2026 (2.1.0): what a parcel or a product is sold by,
    // the tilde the estimated quantity on a pack, beside shipping.
    // `briefcase` carries a lookahead since 25 Oct 2026 (2.2.0): `briefcase-medical` is the first-aid
    // kit, filed in Health.
    // `sneaker-fast` joined on 9 Dec 2026 (3.4.0): the sneaker with the set's speed lines stays with the sneaker.
    // `stocking` joined on 22 Dec 2026 (4.0.0), beside the socks and the gift it holds. `truck` carries a
    // lookahead since then: `truck-tow` fetches a car that broke down, not an order, so it is a vehicle.
    // `delivery-robot` joined on 26 Dec 2026 (4.1.0): it carries an order, so it sits with the truck.
    match:
      /^(?:bikini|bow-tie|bra|cap|clothes-button|delivery-robot|dress|gem|hanger|hat|jacket|lipstick|necktie|pants|perfume-bottle|ring-diamond|shorts|skirt|sneaker|sneaker-fast|socks|stocking|underwear)$|^(shopping-|handbag|briefcase(?!-medical)|receipt|tag|package|truck(?!-tow)|gift|coupon|(badge-)?percent|store|shirt$|paper-bag$|container$|glasses$|sunglasses$|weight(-tilde)?$|luggage$|concierge-bell$)/,
    blurb:
      "Carts, bags and luggage, a paper bag, receipts, shipping and its container, a delivery robot, the weights a parcel is sold by, the shopfront and the bell on its counter, a shirt and a jacket, a skirt, a bikini, a bra and underwear, a bow tie and a necktie, a cap and a hat, a Christmas stocking, a clothes button, a lipstick and a perfume bottle, a gem, the tags and the discount marks.",
  },
  {
    // `flag` and `traffic-light` are both road furniture: a marker you plant
    // and the lights at the junction, next to the routes they sit on.
    label: "Maps",
    // `radar` joined on 13 Sep 2026 with batch B: a sweep over rings is the
    // screen that finds where things are, and it sits beside the compass.
    // `anchor` and `anchor-2` joined on 28 Sep 2026: an anchor marks the harbour
    // on a chart, next to the compass. Transport is the vehicles themselves, and
    // an anchor is not one. A prefix, so the anchor's states land here too.
    // `landmark` joined on 28 Sep 2026: the columned front a bank or a museum
    // wears, a building like `building` and `buildings` beside it, not money.
    // `directions` joined on 11 Oct 2026 (1.8.0): three ways out of a junction,
    // beside the routes.
    // `flag-swallowtail` and `flag-triangle-right` joined on 20 Oct 2026 (2.1.0): two pennants beside the flag.
    // Joined on 25 Oct 2026 (2.2.0): the cone and the barrier that close a road, beside its lights; the
    // factory beside the buildings; the crosshair beside the locate marks it is drawn like; the footprints,
    // a trail someone walked. `route` carries a lookahead so `router` falls through to Devices.
    // `flag-hill` joined on 9 Dec 2026 (3.4.0): a flag planted on a summit, beside the flags.
    // `fire-hydrant`, `lamp-street` and `tent-circus` joined on 22 Dec 2026 (4.0.0): two things that stand
    // at the side of a street, beside its lights and its signpost, and the big top beside the tent.
    // `barrier-gate` and `crosswalk` joined on 26 Dec 2026 (4.1.0): the arm across a car park's way in and
    // the stripes people cross on, beside the lights and the road works.
    match: /^(?:barrier-gate|bridge|cabin|crosshair-x|crosswalk|signpost|church|ferris-wheel|fire-hydrant|fountain|guesthouse|hotel|lamp-street|mosque|parking|school|shepherds-hut|temple|tent-circus|tower|warehouse|windmill)$|^(map|compass|locate(-fixed|-off)?$|building|landmark$|route(?!r)|radar|flag(-swallowtail|-triangle-right|-off|-hill)?$|traffic-light|traffic-cone$|construction$|milestone$|anchor(-|$)|directions$|factory$|crosshair$|footprints$|barn$|castle$|lighthouse$|tent$)/,
    blurb: "Pins, maps, compasses, the locate marks and the crosshair, routes, a signpost, footprints, the radar, the buildings, a factory, a barn, a castle and a landmark, a lighthouse, a tent and a circus tent, flags, a milestone, the lights at the junction, a crosswalk, a street lamp and a fire hydrant, a barrier gate, the cone and the barrier of road works and two anchors.",
  },
  // Opened 11 Sep 2026 with the seven of batch C, the first time the set has
  // drawn the inside of a building rather than its outline. The `home` icon
  // stays in Web: that drawing is a navigation glyph, the roof that means "take
  // me back", where this shelf is the furniture and the fabric.
  {
    label: "Home",
    // The 2.3.0 stays batch (30 Oct 2026) moved in what a room is fitted with: the bath, the shower and the
    // soap, the kitchen and laundry machines, an air vent and the safe. `microwave` must match here before
    // Media's `mic` prefix takes it, and the pump bottle before Food & Drink's `bottle`: soap, not a drink.
    // 2.5.0 (1 Nov 2026) added the rest of a stay: a couch, the blinds, a desk and an office desk, a heater, a
    // round mirror, the minibar fridge, a hot tub, a sun lounger and a table outside, and the machines' -off
    // states. `sun-lounger` must match here before Weather's `sun` prefix takes it.
    // 2.7.0 (16 Nov 2026) drew the windows, the curtains, three lamps, a sink and the garage, open and
    // shut: the fabric and fittings of a room, beside the doors and the blinds.
    // 3.4.0 (9 Dec 2026) added the smoke alarm, which a listing names among a stay's safety amenities, and
    // the fence round the garden, beside the brick wall.
    // `cooker-hood`, `dishwasher` and `multicooker` joined on 17 Dec 2026 (3.9.0): kitchen machines,
    // beside the oven, the microwave and the kettle.
    // `chest-drawers`, `shelving-unit` and `vacuum` joined on 22 Dec 2026 (4.0.0): two more pieces of
    // furniture beside the wardrobe, and the vacuum cleaner beside the washing machine.
    // `balcony`, `hammock` and `sewing-machine` joined on 26 Dec 2026 (4.1.0): a room's way outside beside the
    // windows, somewhere to lie beside the sun lounger, and one more machine. `door-hanger` came in on `door`.
    match: /^(?:alarm-smoke|armchair|balcony|hammock|sewing-machine|wardrobe|bubbles|lamp-ceiling|bubbles-sparkles|chest-drawers|cooker-hood|dishwasher|electric-kettle|multicooker|elevator|escalator|hair-dryer|fence|laundry-basket|rocking-chair|shelving-unit|stairs|toaster|towel-rack|vacuum|vault-2)$|^(bed|sofa|couch$|door|brick-wall|blinds$|desk(-office)?$|heater$|mirror-round$|bath$|hot-tub$|shower-head$|soap-dispenser|bottle-pump$|spray-can$|washing-machine(-off)?$|refrigerator(-mini)?$|microwave$|oven(-off)?$|air-vent$|vault$|sun-lounger$|outdoor-seating$|window(-horizontal|-awning)?(-open)?$|curtains(-open)?$|lamp(-desk|-floor)?$|sink$|garage(-open)?$)/,
    blurb: "Beds and a bunk bed, a sofa, a couch, an armchair and a rocking chair, doors, a sign for the handle and the wall behind them, a balcony, stairs, an elevator and an escalator, windows, curtains and blinds, lamps, a desk, a wardrobe, a chest of drawers, a shelving unit, a mirror, the bath, a hot tub, a sink, the shower and the soap, a pump bottle and a spray can, the fridge and the minibar, the oven, the microwave, the toaster, the washing machine and the laundry basket, a sewing machine, a vacuum cleaner, a hair dryer, a heater, an air vent, a safe, a smoke alarm, the garage, a fence, a sun lounger, a hammock and a table outside.",
  },
  {
    // Ahead of Layout, whose `list` prefix would otherwise claim `list-music`.
    //
    // `maximize` and `minimize` are deliberately NOT here, though they arrived
    // with this batch as fullscreen controls: four corner brackets read as a
    // viewport being framed, not as playback, and the shelf files by what a
    // drawing reads as. They are in Layout with the panels. "fullscreen" is an
    // alias on both, so the word still lands on them.
    //
    // `gallery-*` goes the other way and is here rather than in Layout, though
    // it is drawn from panels: a gallery is a carousel of pictures, and the
    // person looking for one is looking where `image` and `images` are. The
    // drawing is panels, the thing is media, and this shelf files by the thing
    // wherever the two disagree — the same call the taxonomy makes for `wifi`.
    label: "Media",
    match:
      /^(?:aperture|capture|clapperboard|director-chair|motion-path|landscape|panorama|portrait|reframe|reframe-vertical|spotlight|video-user|gif|resolution-(?:2k|4k|5k|8k|hd|sd)|clapperboard-off|clarinet|disc|drum|ease-in|ease-in-out|ease-linear|ease-out|guitar|guitar-electric|mask-theater|piano|piano-off|speaker-off|speakers|turntable|video-frame|video-off|eighth-note|eighth-note-(?:arrow-down|arrow-up|check|minus|plus|x))$|^(play(?!-bug$)|pause|stop|record|skip-|fast-forward|rewind|repeat|replay|volume|audio-lines|mic(?!roscope)|megaphone|headphones|headset|earbuds|airpods|audio-to-|shuffle|music-note|list-music|list-video|camera|image|cast|subtitles|captions|picture-in-picture|gallery-|podcast|queue|film|airplay$|video(?:-2)?$|broadcast$|radio$|eject$|keyframes$|aspect-ratio$|ratio-|speaker$|boom-box$|cassette-tape$|satellite-dish$)/,
    // `earbuds` and `airpods` beside `headphones`, 13 Sep 2026: what you listen
    // through files where listening does, not with the phone they pair to.
    // `keyframes`, the aspect ratios and `aspect-ratio` joined on 11 Oct 2026
    // (1.8.0): the timeline's marks and the shapes a frame is cut to, where video
    // and photos are.
    // `speaker`, `boom-box`, `cassette-tape` and `satellite-dish` joined on 25 Oct 2026 (2.2.0): what
    // plays sound and what it plays, beside the radio, and the dish that takes a broadcast in.
    // The resolution badges and `gif` joined on 10 Dec 2026 (3.5.0): the quality a video plays at
    // and the looping image, labels in a frame, filed with what they label rather than with the
    // file formats, which are documents.
    // `director-chair` and `motion-path` joined on 12 Dec 2026 (3.6.0): the chair belongs to the film set,
    // beside the clapperboard, not to the living room, and the path sits with the easing curves and keyframes.
    // 13 Dec 2026 (3.7.0): `audio-to-*` by the sound it starts from, where `text-to-*` is Text by its T; the
    // person in a tall and a wide frame as the two ways a picture is held; `reframe` beside the ratios.
    // `guitar-electric` and `turntable` joined on 22 Dec 2026 (4.0.0), beside the guitar and the disc. The
    // instant camera, the movie camera and the microphone on its stand came in on their prefixes.
    // `panorama` joined on 26 Dec 2026 (4.1.0), beside the portrait and landscape frames.
    blurb:
      "Playback, volume, capture, casting and AirPlay, eject, video, broadcast, the dish and the radio, the speaker, the boom box, the cassette, the disc and the turntable, a guitar and an electric guitar, a piano, a clarinet and a drum, an instant camera and a movie camera, a film reel, the clapperboard, the director's chair and the theatre mask, the sound and image marks, sound turned into a picture, a song or a video, the portrait, landscape and panorama frames, a video cut to another shape, a stage light, the aperture, the easing curves and a motion path, the resolution badges and the GIF, and what you listen through.",
  },
  // `activity` is a pulse trace, not a transport control — it reads against the
  // bar charts and the signal bars, which is where the design file files it too.
  {
    label: "Charts",
    // `water-meter` joined on 26 Dec 2026 (4.1.0): a gauge with a drop under its needle, beside the gauges.
    match: /^water-meter$|^(bar-chart|bars-progress|chart-|trending|signal|progress|loader|activity|gauge(-|$))/,
    blurb: "Trends, bar, column and stock charts, a pyramid, a treemap, signal strength, progress and activity markers, the gauges and a water meter.",
  },
  // Boxes on wires. A diagram says how things relate, where a chart says how
  // much, so the four of them are their own shelf rather than the tail of
  // Charts; `chart-diagram` stays with the charts because it is named as one.
  {
    label: "Diagrams",
    // `workflow` joined on 18 Oct 2026 (2.0.0): two boxes on an elbow, the other set's name for it.
    // `binary-tree` joined on 26 Dec 2026 (4.1.0): one node with three under it, beside the subtask.
    match: /^(binary-tree$|diagram-|workflow$|nodes-cycle$|flow-|gate-|wave-square$)/,
    blurb: "Boxes on wires: a project, a subtask, a tree, a cycle, and what comes before and after; the flowchart's shapes, the logic gates and the square wave they switch on.",
  },
  // `code`, `terminal`, `bug` and the `app-*` tiles are the developer surface
  // of the devices around them, eleven sets today, and they stay here until
  // this card reaches the count that split Chevrons & Carets out of Arrows.
  // `app-*` is the tile on a phone's home screen with its badge, so it files
  // beside `smartphone-check`; the bare tile is `square`, in Shapes, and only
  // the badged members carry the word. The prefix is anchored for the reason
  // `at$` gives under Mail: unanchored, `app` would take every future
  // `apple` or `approve`.
  {
    // `bug` is the software bug, so it sits with `code` rather than in a
    // shelf of creatures the set does not have.
    // The peripherals joined on 11 Sep 2026 with batch A: a printer, a keyboard,
    // the USB trident and the drive it plugs in are the same kind of thing as
    // `plug` and `battery`, which were already here. `calculator` is here for
    // the same reason and not in Finance: the shelf files by what the drawing
    // IS, and it is a desk device, not money. `usb` is a prefix, so `usb-drive`
    // and anything else on that port lands beside it.
    label: "Devices",
    // `card-sim` and `unplug` joined on 11 Oct 2026 (1.8.0): the phone's SIM, and
    // `plug` pulled from its socket. `router` joined on 25 Oct 2026 (2.2.0), beside the server.
    // `sd-card`, `gamepad-retro` and four `hard-drive-*` signs joined on 9 Dec 2026 (3.4.0), each
    // anchored beside the card, controller or drive it is drawn on.
    // `card-sim-off`, `network` and `square-dashed-terminal` joined on 15 Dec 2026 (3.8.0): the SIM
    // struck off, a machine on its network line beside the router, and a terminal in a dashed square,
    // which Shapes would take by its first word if it were not anchored here first.
    // `devices` and `set-top-box` joined on 17 Dec 2026 (3.9.0): a phone before a laptop, and the box
    // under the television, beside `tv`.
    // `walkie-talkie` joined on 22 Dec 2026 (4.0.0): a handset you talk into, beside the phones. `radio`
    // is what you listen to and stays in Media.
    // The hard drive's two arrows joined on 29 Dec 2026 (4.2.0). The rest of that release came in on their prefixes.
    match: /^(?:binary|card-sim-off|circuit-board|computer-classic|devices|ethernet-port|fax|focus|focus-lock|gamepad-directional|gamepad-off|joystick|mouse-lock|network|play-bug|rectangle-goggles|rectangle-goggles-off|remote-control|router-off|security-key|serial-port|set-top-box|serial-port-off|square-dashed-terminal|touchpad-mouse|touchpad-mouse-off|walkie-talkie)$|^(smartphone|phone|tablet|laptop|monitor|terminal|database|server|battery|bluetooth|code|plug|bug|cpu|printer|keyboard|usb|calculator|qr-code|scan(?!-face|-user)|app(?=-|$)|watch$|hard-drive(-plus|-x|-check|-alert|-arrow-down|-arrow-up)?$|cable$|cctv(-off)?$|mouse(-off)?$|shredder$|gamepad(-retro)?$|tv$|regex$|webcam$|card-sim$|sd-card$|unplug$|router$)/,
    blurb: "Phones, tablets, laptops, handsets, a walkie-talkie, printers, keyboards, servers, a router and a network, databases, terminals, code, binary and a regular expression, processors, bugs and a debug run, the app tiles, the QR code, the scan frame with what it reads, the focus frame, a watch, a hard drive, a cable, a pair of goggles, the app windows, a CCTV camera, a mouse and a touchpad, a webcam, a shredder, a fax, a circuit board, the serial and ethernet ports, a security key, a memory card, a gamepad, a retro pad on its cord and the direction keys, a classic desktop computer, a television and its remote.",
  },
  {
    label: "Pointers",
    // The pointing hand is the other cursor, the one a link shows, so its four
    // directions file here rather than on a shelf of hands the set does not have.
    // The open and closed hands are the grab and grabbing cursors beside it.
    // `mouse-pointer` joined on 20 Oct 2026 (2.1.0): the cursor's arrow with its tail.
    match: /^(cursor|mouse-pointer$|hand-(pointer|closed|open))/,
    blurb: "Cursors, the mouse pointer, the pointing, open and closed hands and the states they carry.",
  },
  {
    // Ahead of Layout, which owns `align-*`: those move an object, `text-align-*`
    // sets a paragraph, and `text-` claims it here. The bare `align-left` family
    // took the longer name on 7 Nov 2026 (2.6.0), when the object row arrived and
    // `align-center` beside `align-center-horizontal` stopped saying which was which.
    // `quote` and its three siblings are here rather than in Mail with the
    // speech bubbles: a quotation mark is a typographic mark, and the bubble is
    // the thing it goes inside. `language` is here for the same reason and it is
    // the one that could have gone to Web — it is an A beside a CJK glyph, so it
    // is letterforms first and internationalisation second.
    // The inputs and `compact` joined on 11 Oct 2026 (1.8.0): a field text is
    // typed into, beside the text cursor that types it, and the summary a thread
    // is compacted to. `input-sparkles` goes to AI on its sparkles.
    // The punctuation joined on 18 Oct 2026 (2.0.0) for the reason `quote` is here: the ampersand,
    // the comma, colon and semicolon, the hyphen, the pipe, the tilde and the backtick are marks a
    // line of text is set in. text-align-2-start and -end, the stack against a margin, sit with
    // the stack they redraw.
    label: "Text",
    match:
      // `paragraph-spacing`, `transcript` and `type-plus` joined on 17 Dec 2026 (3.9.0): the space between
      // paragraphs beside line-height, speech written out beside text-to-speech, and type with a plus.
      /^(?:baseline|case-lower|paragraph-spacing|replace|transcript|type-fast|type-on-path|type-variable|type-vertical)$|^(bold|italic|underline|strikethrough|heading|pilcrow|kerning$|baseline-shift$|subscript$|superscript$|indent|letter-|line-height|text-|type$|type-(height|width|size|off|plus)$|square-type$|quote|language|slash$|case-(sensitive|upper)$|a-(?:arrow-(?:up|down)|text-cursor)$|spell-check$|type-outline$|whole-word$|input(-|$)|compact$|ampersand$|accent-grave$|colon$|semicolon$|comma$|hyphen$|pipe$|tilde$)/,
    blurb: "The quotation marks and the punctuation, the formatting marks, the case marks with the text-size arrows, the type size marks, kerning and the baseline shift, the letter at the cursor and the spell check, the slash, the alignment stack, vertical type, type on a path, text turned into a picture, a video, a song or a voice, and what sets a paragraph.",
  },
  {
    label: "Layout",
    // `symmetry-horizontal` and `symmetry-vertical` joined on 20 Oct 2026 (2.1.0): a shape and its mirror
    // across an axis, beside the flips.
    // `fullscreen` and `fullscreen-exit` sit here with `maximize` and
    // `minimize` for the reason given under Media: brackets and diagonals
    // framing a viewport read as layout, whatever they are used to resize.
    // `table(-|$)` is anchored so it can never take `tablet-*`, which Devices
    // claims first today but would not if the rows were ever reordered. The
    // hyphen lets the table's own edits in (1.2.0: rows, columns, cells, pivot).
    // 1.5.0 added the columns, the blocks and the flips: blocks are the page's
    // own building pieces beside the grids, and a flip mirrors an object the way
    // `align-*` moves one.
    // `fold-` joined on 11 Oct 2026 (1.8.0): two arrows pressing a rule, what
    // collapses a section, beside the fullscreen corners.
    // `context-menu` joined on 9 Dec 2026 (3.4.0): the right-click menu, beside the menus.
    // `crop-marks`, `crop-outside` and `canvas-size` joined `crop`, and `compress` the minimize corners, on 13 Dec 2026 (3.7.0).
    // `dimensions` joined on 26 Dec 2026 (4.1.0): a box with its width and height marked, beside `canvas-size`.
    match: /^(?:border-bottom|border-inside|border-inside-horizontal|border-inside-vertical|border-left|border-right|border-top|fit-height|fit-width|rows-2|crop|crop-marks|crop-outside|canvas-size|dimensions|compress|guidepoint|guidepoint-arrow-down|guidepoint-arrow-up|guidepoint-vertical-arrow-left|guidepoint-vertical-arrow-right|mount|triangles-centerline-horizontal|triangles-centerline-inward-horizontal|triangles-centerline-inward-vertical|triangles-centerline-vertical|layer-boxes|before-and-after|group|ungroup|context-menu)$|^(layer-(?:mask|arrow)|separator-|unfold-|panel|layout|layers|grid|table(-|$)|list|align|menu|maximize|minimize|fullscreen|columns-|blocks(-|$)|flip-|fold-|symmetry-)/,
    blurb: "Panels, layers, grids, blocks, columns, tables, their borders and their row, column and cell edits, lists and a timeline, alignment and the space between, the flips and the symmetry axes, the folds and unfolds, grouping, the crop with its trim marks, the canvas size and the dimensions of a box, a box pressed smaller, the layer masks, a separator, a before and after split, the menu marks and the fullscreen corners.",
  },
  {
    label: "Users",
    // `scan-user` joined on 20 Oct 2026 (2.1.0): scan-face's frame round a user, beside it.
    // `wheelchair-fast` joined on 15 Dec 2026 (3.8.0): the wheelchair in motion, beside it.
    // `wheelchair-off` joined on 17 Dec 2026 (3.9.0): the wheelchair struck off, beside them.
    match: /^(user|square-user$|scan-(?:face|user)|contacts$|id-(?:card|badge)$|accessibility$|wheelchair(-fast|-off)?$|fingerprint-pattern$|hat-glasses$)/,
    blurb: "People, accounts, contacts, the ID card, a fingerprint, the incognito hat, the accessibility figure, the wheelchair, one at speed, and the signs that badge them.",
  },
  // Opened 14 Sep 2026 with the six faces of 1.0.0. NOT Users: `user` is an
  // account, a silhouette standing for whoever signs in, and these are drawn
  // people with hair, faces and a pacifier. Anchored on each word so a later
  // `boyfriend` or `babysitter` has to be filed on purpose.
  {
    label: "People",
    // `mustache` joined on 16 Nov 2026 (2.7.0): hair on a face, drawn like the faces here.
    // `person-walking` and `person-walking-fast` joined on 15 Dec 2026 (3.8.0): the standing figure in
    // motion. Hiking and the treadmill are exercise and file under Sport beside the sprinter.
    match: /^(person-standing|person-walking|person-walking-fast|boy|girl|baby(-2)?-(boy|girl)|mustache)$/,
    blurb: "A person standing, walking and walking fast, the boy, the girl and the babies, with a curl, a bow or a pacifier, and a mustache.",
  },
  // Two marks, opened 11 Sep 2026. NOT Users: a Mars glyph is not a person, it
  // is the sign for one, and a shelf holds what the drawing is. Anchored on
  // purpose, so it takes a third gender mark and nothing else.
  {
    label: "Gender",
    match: /^(mars|venus)$/,
    blurb: "The Mars and Venus marks.",
  },
  // Opened 22 Sep 2026 with the symbol batch. Ahead of Actions, whose `x`
  // would otherwise take `x-line-top`. `x` stays in Actions as a verb, the mark
  // that closes a thing, and `percent` in Commerce as a discount; these are the
  // marks a formula is written in. `plus` and `minus` stayed in Actions as verbs
  // until 7 Nov 2026, when the comparison signs arrived and a shelf with divide
  // and equal but neither of them read as missing two. Search finds them either way.
  // The single brackets and the tally joined on 18 Oct 2026 (2.0.0); a
  // single `bracket-` is spelled out, since `bracket-arrow-*` is the log-in pair in Arrows.
  {
    label: "Math",
    // The Greek letters, the function sign, the angle and the radius joined on 20 Oct 2026 (2.1.0),
    // sigma, pi and function with their square and circle forms, which have to be
    // claimed here before Shapes takes every `square-` and `circle-`.
    match: /^(?:greater-than|greater-than-equal|less-than|less-than-equal|math-symbols|radicand)$|^(asterisk|braces|brackets|divide|equal|hash|infinity|minus|parentheses|plus|radical|variable|x-line-top|brace-(?:left|right)|bracket-(?:left|right)|parenthesis-(?:left|right)|tally|angle|radius|lambda|omega|phi|(?:square-|circle-)?(?:sigma|pi|function))(-|$)/,
    blurb:
      "Plus and minus, the equals and its approximate and negated forms, divide, the four operators together, the radical, infinity, the asterisk, the hash, the parentheses, braces and brackets in pairs and alone, the tally from one to five, the variable and the mean, sigma, pi, lambda, omega and phi, the function sign, the angle and the radius.",
  },
  // Opened the same day: the keys a shortcut is spelled with. Caps lock, tab
  // and return are arrows and file in Arrows; eject is a transport control and
  // files in Media.
  {
    label: "Keyboard",
    match: /^(?:alt|delete-forward)$|^(command|option|escape|space)$/,
    blurb: "The command and option keys, escape and the space bar.",
  },
  // The faces and the two thumbs. Ahead of Actions so the thumbs are reactions
  // rather than verbs; a face is not a person and a thumb is not a verb.
  {
    label: "Emoji",
    match: /^(?:ghost|party-popper)$|^(face-|thumbs-|alien$)/,
    blurb: "Faces, an alien's among them, and the reactions that go with them.",
  },
  // Opened 24 Nov 2026 (3.0.0) for the peace sign and the yin and yang. Not Emoji, whose row is faces and
  // reactions, and not Maps, whose temple and church are buildings: these are the marks themselves.
  // Anchored, so it takes no family by prefix.
  {
    label: "Symbols",
    match: /^(peace|yin-yang)$|^zodiac-/,
    blurb: "The peace sign, the yin and yang and the twelve signs of the zodiac.",
  },
  {
    // Ahead of Shapes so `triangle-alert`, `octagon-alert` and `info` read as
    // status rather than as the polygons and circles they are drawn from, and so
    // `star` and `heart` read as marks you set on a thing rather than as the two
    // outlines they happen to be. `eye` is the show/hide operation, next to lock.
    label: "Actions",
    // `zap` sits here for the reason `lightbulb` does: it is an energy mark you
    // set on a thing — instant, fast, powered — not a control you operate, and
    // not the weather. The storm belongs to a cloud, and this bolt has none.
    // `hand-heart` is named for the hand, so it no longer arrives through the
    // `heart` alternative it used to sit under as `heart-hand`, and needs its
    // own. It stays here rather than moving: it is still the mark you set on a
    // thing, and there is no hand shelf for it to join.
    // `lifebuoy` joined on 28 Sep 2026 beside the siren: the ring you throw to
    // someone in trouble, and the mark a help or support link wears.
    // `fire-extinguisher` joined on 25 Oct 2026 (2.2.0) beside them: the safety kit on the wall.
    // `triangle-zap` joined on 26 Dec 2026 (4.1.0): the high voltage sign, a warning before it is a triangle.
    match:
      /^(?:password)$|^(check|double-check|x|more|lock|unlock|key(?:-round|-round-off|-square|-off)?$|shield|badge|download|upload|filter|eye|star|heart(?!-pulse)|hand-heart|alert|octagon-(?!dot$)|triangle-alert|triangle-zap$|info|question|lightbulb|zap|flame|ban(?!ana)(?!dage)|siren$|delete$|lifebuoy$|fire-extinguisher$|bomb$|explosion$)/,
    blurb: "Checks, crosses, the everyday verbs, the siren, the bomb and its blast, the lifebuoy, the fire extinguisher, the high voltage sign and the marks that guard a thing.",
  },
  {
    // Next to Actions rather than inside it: those are marks you read, a check
    // or an alert reporting what happened, while these are widgets you set.
    // Prefixes rather than exact names, so the family this is being drawn
    // towards lands here too: a bare `slider`, a `toggle-left`.
    label: "Controls",
    // `grip` anchored on 20 Oct 2026 (2.1.0), so `gripper`, the claw, falls through to Tools.
    // `knob` and `reduce-motion` joined on 13 Dec 2026 (3.7.0): a dial is turned, and the ball runs over a slider.
    match: /^(?:light-max|light-min|knob|reduce-motion)$|^(toggle|slider|grip(?=-|$)|power)/,
    blurb: "Toggles, sliders, a dial, the reduced motion setting and the drag handle.",
  },
  {
    // A shelf of one, and that is fine: Zafar's rule is that a drawing sits on
    // the shelf it belongs to whatever the count, so a shelf waits for its
    // second name rather than the name waiting for a shelf. The mortarboard
    // spent the v0.6.0 batch in Sport, on the reading that a qualification is
    // an achievement and belongs beside a trophy; it is a school, and that is
    // what someone types looking for it.
    label: "Education",
    match: /^(?:abacus|backpack|flashcards|student|teacher)$|^graduation-cap/,
    blurb: "The mortarboard, the teacher at the board, a student in the cap, study cards and an abacus.",
  },
  // Three shelves opened 13 Sep 2026 with the twenty-nine of batch B, whose
  // names had been filing under Other. Each files by what the drawing IS.
  // The third, AI, now leads the list (see the top).
  // Opened 5 Oct 2026 for 1.7.0: the balance and the gavel are the law's marks, not a tool or a
  // weight, and the signature line is where a document is made binding. The two tipped balances
  // joined it the same day.
  {
    label: "Law",
    // `handcuffs` joined on 22 Dec 2026 (4.0.0): an arrest, beside the gavel.
    match: /^(copyright|gavel|handcuffs|scale|scale-unbalanced|scale-unbalanced-flip|signature)$/,
    blurb: "The gavel, the handcuffs, the balance level and tipped, the line you sign on and the copyright mark.",
  },
  {
    label: "Science",
    // `planet` joined on 20 Oct 2026 (2.1.0): the ringed planet, beside the telescope.
    // Joined on 25 Oct 2026 (2.2.0): the binoculars beside the telescope, the DNA helix and the magnet.
    match: /^(?:microscope)$|^(flask|test-tube|atom$|telescope$|planet$|binoculars$|dna$|magnet$)/,
    blurb: "Flasks and test tubes, with the off state and the rack, the atom, the DNA helix, the magnet, the telescope, the binoculars and a planet.",
  },
  {
    // The body and what measures it. `ear` is anchored so `earbuds` falls
    // through to Media, and `thermometer$` so the weather thermometers fall
    // through to Weather: a clinical stick takes a temperature, a tube beside a
    // sun reports one.
    label: "Health",
    // Joined on 25 Oct 2026 (2.2.0): the skull and the bone with its fracture, beside the brain and
    // the lungs, and the first-aid kit.
    match: /^(?:iv-bag|blood-pressure|brain-off|brain-side|cross|facemask|hospital|pill-bottle|virus)$|^(brain$|lungs|ear(-|$)|heart-pulse$|pill$|bandage$|syringe(-off)?$|stethoscope$|thermometer$|skull$|bone(-fractured)?$|briefcase-medical$|cigarette(-off)?$)/,
    blurb: "The brain, the lungs, the skull, a bone whole and broken, the ear and what it hears, the heart's pulse, a pill, a plaster, a syringe, the stethoscope, the clinical thermometer, the first-aid kit, an IV bag, a virus, and off states for the brain, the syringe and the cigarette.",
  },
  {
    // `crown` is what a winner gets, so it sits with the trophy rather than
    // with the marks in Actions.
    // The games joined on 28 Sep 2026 with the topic batch: five balls, the
    // cricket bat, the crossed hockey sticks and the flag in its hole. Each
    // name leads with its game, so the game is the prefix: a golf ball or a
    // tennis racket lands here without another edit.
    label: "Sport",
    // `target` joined on 1 Oct 2026 (1.5.0): the archer's and the darts player's
    // board, a goal hit, beside the trophies. Anchored, so it takes its own name.
    // `chess-rook` and `dumbbell` joined on 25 Oct 2026 (2.2.0): a board game's piece and the gym's weight.
    // `volleyball` joined on 9 Dec 2026 (3.4.0), on the shipped balls' construction.
    // `person-hiking`, `person-treadmill` and `seesaw` joined on 15 Dec 2026 (3.8.0): a hike and a
    // treadmill run beside the sprinter, and the seesaw as play, which this shelf already holds.
    // `axe-battle`, `bowling-pins` and `cannon` joined on 22 Dec 2026 (4.0.0): a game's weapons beside the
    // swords and the pistol, and the pins beside their ball.
    match: /^(?:axe-battle|bowling-ball|bowling-pins|cannon|club|sports-court|gun|ice-skate|person-hiking|person-treadmill|ping-pong|seesaw|snorkel|spade|sprint|sword|sword-off|swords|volleyball|whistle|whistle-off)$|^(trophy|award|podium|medal|crown|flag-chequered|american-football|baseball|basketball|cricket|golf|hockey|soccer|tennis|target(-arrow)?$|chess-|dumbbell$|ski$|waves-ladder$)/,
    blurb: "Trophies, awards, crowns and the places on the podium, the balls of seven games, two bowling pins, a cricket bat, hockey sticks and a puck, a golf hole, a target and one with its arrow home, a chess rook, a sword, crossed swords, a battle axe, a cannon and a pistol, the club and the spade, a dumbbell, a skier, an ice skate, a snorkel, a sprinter, a hiker, a run on a treadmill, a seesaw, the whistle, the pool's ladder and a court.",
  },
  {
    // The four of them are the objects, not the act of eating: a mug, a cake, a
    // bowl and a bottle. `coffee` is filed here rather than beside `store` for
    // the reason `graduation-cap` left Sport — the line is what the drawing IS.
    label: "Food & Drink",
    // `cookie`, `hamburger` and `pizza` joined on 25 Oct 2026 (2.2.0). `hamburger` stays a search word
    // for `menu` too, where it means the three bars.
    // `cooking-pot` and `grill` joined with the 2.3.0 stays batch: what the food is cooked in, beside the bowl it
    // is served in. The coffee maker and its pot came in on the `coffee` prefix.
    // 2.5.0 brought breakfast, a soda can, a spoon and fork, and the cooking pot's -off state.
    // `cup-togo`, `eggplant`, `pepper-hot`, `pie` and `pineapple` joined on 22 Dec 2026 (4.0.0), each its own
    // name only, so `pie` leaves `pie-chart` to Charts. The slice of cake came in on the `cake` prefix.
    // `cleaver` joined on 26 Dec 2026 (4.1.0): the butcher's knife, beside `slice`.
    match: /^(?:apple|avocado|banana|beef|beer|chef-hat|burger-box-hot|champagne|cleaver|cocktail-tropical|croissant|cup-soda|cup-togo|cupcake|donut|drumstick|eggplant|frying-pan|glass-water|grape|hot-tea|martini|pear|pepper-hot|pie|pineapple|pitcher|popcorn|salad|slice|taco|teapot|tumbler|wine|wine-crack|wine-off)$|^(coffee|cake|soup|bottle|cookie$|hamburger(-off)?$|pizza$|cooking-pot(-off)?$|grill$|breakfast$|can-soda$|utensils$)/,
    blurb: "An apple, a pear, a pineapple and an avocado, an eggplant and a chili pepper, a chef's hat, the mug, a paper cup to go, the coffee maker and its pot, a teapot and a pitcher, breakfast, the cake, a slice of it, a cupcake and a pie, the bowl, a spoon and fork, a kitchen knife and a cleaver, a cooking pot, a frying pan, a grill, the bottles, the glasses from a tumbler to a champagne flute, a cracked wine glass, a soda can, a cookie, a burger and a slice of pizza.",
  },
  {
    // Ahead of Tools, which would otherwise be the shelf a brush and a roller
    // fall towards: these make a picture, where a hammer makes a repair. The
    // roller comes with them rather than with the tools for the same reason a
    // gallery comes with the images — the thing, not the drawing.
    // The bare `wand` joined on 22 Sep 2026 (Zafar): it is the design app's
    // magic tool, beside the brush and the palette, not an AI mark. The
    // sparkles are what say AI, so `wand-sparkles` stays on that shelf.
    // `frame` joined on 1 Oct 2026 (1.5.0): the design app's frame tool, beside
    // its magic wand. Anchored, so `frame-*` is filed on purpose.
    label: "Art",
    // `vector-square` and `vector-polygon` joined on 20 Oct 2026 (2.1.0): the vector tool's nodes, beside the frame tool.
    // `bezier-curve` beside the spline, 12 Dec 2026 (3.6.0).
    // `scale-down` and `scale-up` beside the scale tool and the two stroke settings beside the dashed line, 13 Dec 2026 (3.7.0).
    match: /^(?:bezier-curve|blur|brush|corner-chamfer|corner-inverted|corner-notch|corner-sharp|gradient-linear|line-dashed|line-diamond-left-horizontal|line-dot-left-horizontal|line-triangle-left-horizontal|scaling|scale-down|scale-up|line-style|line-weight|spool|curves|lasso|pipette|scribble|spline|square-round-corner|tangent)$|^(stroke-line-join-|paint|palette|easel|swatch-book$|wand$|frame$|vector-)/,
    blurb: "The brush, the roller, the paint bucket, the palette, the pipette, the swatch book, the easel, the magic wand, the lasso, the frame tool, the scale tool, scaling up and down, the vector line, path, points and shapes with a curve's tangent, blur, curves, the spline, a bezier curve, a linear gradient, a dashed line, the line ends, the stroke style and weight, a spool of thread, the corner radius controls, the corner cuts and the stroke joins.",
  },
  {
    // The shelf follows what the thing is, not what the drawing is made of: a
    // toolbox is drawn from the same rounded box as `archive` and belongs here
    // rather than in Files, the same call `gallery-*` gets against Layout.
    // Prefixes, so the family this is being drawn towards lands here too: a
    // `screwdriver`, a `wrench-plus`.
    label: "Tools",
    // `drafting-compass`, `hook` and `gripper` joined on 20 Oct 2026 (2.1.0): the compass beside the
    // pencil and ruler, the crane's hook and the claw.
    // `flashlight` joined on 25 Oct 2026 (2.2.0): the torch from the same drawer.
    // `bucket` joined on 22 Dec 2026 (4.0.0): the pail beside the broom.
    match: /^(toolbox|wrench|hammer|pencil-ruler|screwdriver|pliers|saw|ruler|scissors|broom|bucket$|drill$|drafting-compass$|hook$|gripper$|flashlight(-off)?$|hard-hat$|pipe-section$|crane$|tools$|bolt$)/,
    blurb: "The toolbox, the broom and what comes out of them, a bucket, a wrench crossed with a screwdriver, a bolt, a screwdriver, a drill, a drafting compass, a hook, a gripper, a flashlight, a hard hat, a crane, a pipe section and the rulers.",
  },
  {
    // Opened 11 Sep 2026 for the two of batch A that no shelf could take. Tools
    // is "the toolbox and what comes out of it" and neither of these comes out
    // of one: an eraser and a roll of sticky tape are the desk drawer, which is
    // where a stapler, a pin, a notebook and a pencil would join them. A shelf
    // of two is a shelf. `scissors` and `pencil-ruler` are stationery as much
    // as they are tools and are candidates to move here, which is Zafar's call
    // rather than one this row makes on its way in.
    // The push pin joined on 28 Sep 2026 with its off state. Anchored, so a
    // `pinwheel` would not arrive through it.
    label: "Stationery",
    // The rubber stamp joined on 28 Sep 2026: an office drawer's tool for marking
    // a paper approved. Anchored, so a `stamp-*` family is filed on purpose.
    match: /^(eraser|tape|stapler|notebook|sticky-note|sticker$|pin(-|$)|stamp$|highlighter(-off)?$)/,
    blurb: "The desk drawer: the eraser, the roll of tape, the sticky notes, a sticker, the notebooks, the push pin, the rubber stamp and the highlighter.",
  },
  {
    label: "Shapes",
    // The solids joined on 20 Oct 2026 (2.1.0) and left on 26 Dec 2026 (4.1.0) for the 3D shelf.
    // `blob`, `glass-circle` and `glass-capsule` joined on 15 Dec 2026 (3.8.0): a free shape, and a
    // circle and a capsule as glass, each with its highlight.
    match:
      /^(circle|square|triangle|shapes|dashed|dice|dot$|full|half|quarter|three-quarter|hexagon|puzzle(?:-check|-crack|-off)?$|spiral$|diamond|octagon(-dot)?$|pentagon(-dashed)?$|shadows$|parallelogram$|blob$|glass-capsule$|glass-circle$)/,
    blurb: "Squares, circles, triangles, hexagons, a pentagon, an octagon, a parallelogram, a diamond, a spiral, a blob, a circle and a capsule of glass, a square of noise, a dot and the shapes that hold one, puzzle pieces, dashes and the progress states drawn from them.",
  },
  {
    // `wifi` is here rather than in Charts beside `signal`, which is the sibling
    // it shares a meaning with: the categories file by what a drawing reads as,
    // and a fan of arcs reads as connectivity next to `globe` and `link`, while
    // signal's bars read as a chart. Same reasoning that keeps `activity` out of
    // Media.
    //
    // The badged clouds and `cloud-off` are here rather than in Weather, which
    // follows: the sign is inside the cloud, so they read as the state of a
    // sync, and the person looking for one is looking where `globe-check` and
    // `wifi-x` are. `cloud` and `cloud-rain` stay weather. `cloud-terminal` is a
    // shell run in the cloud, not a sky, so it joins its badged siblings, and the
    // upload and download (1.5.0) are a sync in either direction.
    // `connection`, its plural and `webhook` joined on 11 Oct 2026 (1.8.0): nodes
    // linked, beside `link` and `share`.
    // `cog-play`, `cogs` and `cloud-wifi` joined on 17 Dec 2026 (3.9.0): the settings cog running
    // and doubled, beside `cog`, and the cloud reached over wifi, beside its badged siblings.
    label: "Web",
    match:
      /^(?:cog|cog-dot|cog-play|cogs|iframe|iframe-off|tab)$|^(globe|link|unlink|share|navigation|home|house|search|settings|bookmark|wifi|cloud-(?:check|x|plus|alert|dot|off|arrow|backup|cog|package|play|shield|terminal|download|upload|search|network|sync|clock|signal|wifi)|earth$|connections?$|webhook$|nfc$|rss$)/,
    blurb: "Globes and the earth, the house and the signs on it, links, bookmarks, tabs and frames, connectivity, the RSS feed, cloud services, sync states and web-scoped actions.",
  },
  {
    // Prefixes rather than exact names, so the compounds this family is being
    // drawn towards land here too: `cloud-rain`, `sunrise`, `moon-star`.
    label: "Weather",
    // `temperature-*` and the two weather thermometers joined on 13 Sep 2026:
    // how hot it is outside is the weather, and the sun and the snowflake on
    // them say so.
    // `wind$` is anchored because Nature, evaluated after this, owns
    // `wind-turbine`: the turbine is a thing that stands in a field, the gust
    // is the weather that turns it.
    // `windsock` joined on 9 Dec 2026 (3.4.0): it reads the wind, beside `wind`.
    match: /^(?:droplet-degree)$|^(sun|moon|cloud|umbrella|parasol|temperature|thermometer-|snowflake$|wind$|windsock$|humidity$|haze$|rainbow$)/,
    blurb: "Sun, moon, the moon rising and setting, clouds, snow, wind and a windsock, haze, a rainbow, humidity, the temperatures and the states between them.",
  },
  // Three shelves opened 12 Sep 2026 with the fifteen of batch D, all of which
  // had been filing under Other. Nothing existing took them: Maps is the pin
  // and the route rather than the vehicle, and Weather is the sky.
  {
    // The vehicles themselves. `plane` carries its two states with it, which is
    // why the anchor is a prefix rather than the three names. `rocket` joined on
    // 15 Sep 2026 with its speed-line and upright forms: it is a vehicle before it
    // is a launch.
    label: "Transport",
    // `bus` and `tram` joined on 25 Oct 2026 (2.2.0) with the taxi and the off state of every vehicle
    // that can carry one; `truck-off` stays with `truck` in Commerce.
    // The 2.3.0 stays batch added a caravan, a sailboat and a stroller, each a vehicle, and the charger an
    // electric car plugs into, as the car's own fuel. `car` is anchored on (-|$), so `caravan` needs its own.
    // `cable-car`, `headlight` and `hazard-light` joined on 9 Dec 2026 (3.4.0): a car on a cable,
    // and the car's own lamp and warning switch, beside `car-battery`.
    // `bulldozer`, `jet-fighter`, `shuttle-space` and `truck-tow` joined on 22 Dec 2026 (4.0.0): four more
    // vehicles, beside the tractor, the plane, the rocket and the fire truck.
    // `chairlift`, `child-seat`, `drone` and `kayak` joined on 26 Dec 2026 (4.1.0): beside the cable car, the
    // stroller, the helicopter and the sailboat. The car's doors, its shield and its wifi came in on `car`.
    match: /^(?:baggage-claim|bulldozer|cable-car|chairlift|child-seat|drone|fire-truck|gearbox|fuel|hazard-light|headlight|helicopter|jerry-can|jet-fighter|kayak|moped|shuttle-space|steering-wheel|tractor|truck-tow)$|^(plane|ship|train|tram|bus|bike|rocket|car|caravan|sailboat|stroller|ev-charger)(-|$)/,
    blurb: "The vehicles: plane and its two states, a jet fighter, a helicopter, a drone, ship, a sailboat and a kayak with the ship's wheel, train, tram, a cable car, a chairlift, bus and the double-decker, bike, car, its doors and a child seat, taxi, a fire truck, a tow truck, a bulldozer, a caravan, a stroller, the rocket and a space shuttle, with their off states, a train out of a tunnel, a gearbox, a car battery, the hazard switch, a headlight and the charger an electric car plugs into.",
  },
  {
    // The living and falling half of the outdoors, and `wind-turbine` with it:
    // it is the mark an eco set is read by, and it sits with leaf and droplet
    // rather than alone on a shelf of one.
    label: "Nature",
    // `waves` and `waves-2` joined on 20 Oct 2026 (2.1.0): water on the move, beside the droplet.
    // `feather` and `mountain` joined on 25 Oct 2026 (2.2.0): two feathers and the snow-capped peak.
    match: /^(?:clover|lotus|wreath|mushroom|plant-pot|shamrock|solar|solar-panel|tulip|volcano)$|^(tree|leaf|feather|flower|sprout|droplet|wind-turbine|recycle|waves|mountain)(-|s$|$)/,
    blurb: "Trees and a pine on fire, leaves, a maple leaf, clover and a shamrock, a flower, a tulip, a lotus, a wreath, a sprout and a potted plant, a mushroom, feathers, water, a snow-capped mountain and a volcano, the turbine, a solar panel and the sun rising over one, and the recycling arrows, with the off and plural forms.",
  },
  {
    // `pig` is anchored so it cannot reach `piggy-bank`, which is Finance's and
    // sits earlier in any case.
    label: "Animals",
    // `jellyfish`, `octopus`, `shark-fin`, `whale` and `wing` joined on 15 Dec 2026 (3.8.0), the first
    // creatures drawn whole since the bee; the fin and the wing are parts, as the paw and the tail are.
    match: /^(?:bee|beehouse|fish|jellyfish|octopus|shark-fin|whale|whale-tail|wing)$|^(bird|pig|paw)(-|$)/,
    blurb: "The creatures: a bird and a wing, a pig, a bee and the bees' house, a fish, a whale and its tail, a shark's fin, an octopus, a jellyfish, and a paw print.",
  },
] as const

export type CategoryLabel = (typeof CATEGORIES)[number]["label"] | "Other"

/**
 * The two rows that are not categories: everything, and the leftovers.
 *
 * Unfinished drawings are left here deliberately. A draft that has not earned its
 * filled styles yet has not earned a shelf either, and filing it early hides it
 * among finished work. Give it a category when it ships, not when it is named.
 */
export const OTHER_CATEGORY = "Other"

export const categoryOf = (base: string): CategoryLabel =>
  CATEGORIES.find((c) => c.match.test(base))?.label ?? OTHER_CATEGORY

/**
 * The words someone would type when they don't know what we called it, for the
 * drawings Figma has nothing to say about.
 *
 * Figma's own description is the list to follow where there is one — it is
 * curated per icon, next to the drawing, by whoever drew it — and these
 * patterns fill in behind it. They are patterns rather than a table per icon
 * because they were written to cover 414 drawings without 414 entries, and that
 * remains their job for whatever has not been described yet.
 *
 * Unlike the categories, **every** matching row contributes: the drawing's own
 * family and each modifier hung off it. `bell-x` is a notification and a
 * dismissal, and someone searching either word should land on it.
 *
 * These are search terms first and a caption second. That rules out restating
 * the name — "bell" under `bell` is noise — and rules in the wrong words people
 * actually use: "hamburger" for `menu`, "gear" for `settings`, "PR" for
 * `git-pull-request`.
 *
 * They live in `lib/icon-aliases.json` rather than in this file so that
 * `pipeline/build-data.mjs` can read them too. It cannot import TypeScript, and
 * for as long as it could not, these 106 rows reached the site and nothing
 * else: the CLI and the MCP server had no aliases at all, and `trash` found
 * `bin` here while finding nothing anywhere else.
 */
const ALIASES: { match: RegExp; terms: string[] }[] = (
  aliases as { aliases: { match: string; terms: string[] }[] }
).aliases.map((a) => ({ match: new RegExp(a.match), terms: a.terms }))

/**
 * What another set calls a drawing here, keyed by the name someone would type:
 * `message-square` for `message`, `arrow-big-up` for `arrow-up`.
 *
 * Kept apart from the words above, and matched against the whole query rather
 * than word by word, because a name is not a keyword. Folded into the terms
 * instead — which is how this shipped for an afternoon — `message-square` puts
 * "square" into the message icon's vocabulary, and a search for `square` comes
 * back with every message in the set ahead of the squares.
 */
const NAMED: [string, string][] = Object.entries(
  (aliases as { names?: Record<string, string[]> }).names ?? {}
).flatMap(([icon, list]) => list.map((name): [string, string] => [name, icon]))

const FOREIGN: Record<string, string> = Object.fromEntries([
  // Under its letters alone as well, for a name pasted out of code:
  // `MoveDiagonal2` for `move-diagonal-2`. The names proper come last and win.
  ...NAMED.map(([name, icon]) => [
    name.replace(/[^a-z0-9]+/g, ""),
    icon,
  ]).filter(([letters]) => letters),
  ...NAMED,
])

/** The drawing another set's name asks for, or nothing. */
export function iconNamedElsewhere(query: string): string | undefined {
  return FOREIGN[query.trim().toLowerCase()]
}

const cache = new Map<string, string[]>()

/**
 * Every word an icon answers to besides its name: Figma's description first,
 * then whatever the patterns add, deduplicated.
 *
 * Figma leads because that is the list someone maintains while drawing, and it
 * is the one a reader sees in the design file — a site that searched by
 * something else would be a second, invisible vocabulary. The patterns are not
 * dropped once a description exists, because deleting a working search term is
 * a regression nobody can see: "gear" finding `settings` is not worth losing
 * because the description happens to say "preferences" instead.
 *
 * Cached because the search runs this across the whole set on every keystroke,
 * and the answer for a given name never changes.
 */
export function aliasesFor(base: string): string[] {
  const hit = cache.get(base)
  if (hit) return hit

  const out = [
    ...new Set([
      ...(FIGMA_KEYWORDS[base] ?? []),
      ...ALIASES.filter((a) => a.match.test(base)).flatMap((a) => a.terms),
    ]),
  ]
  cache.set(base, out)
  return out
}
