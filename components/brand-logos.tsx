import { useId, type SVGProps } from "react"

import { BrandMark } from "@/components/brand-mark"
import type { MakerProject } from "@/lib/site-chrome"

/**
 * Three company logos, GitHub's, X's and Figma's, for the links that point at
 * those services.
 *
 * These deliberately do not live in `@/components/icons`, and the usual rule
 * that the site draws itself with its own set does not reach them. A logo is
 * not an icon: it is a fixed mark owned by someone else, it cannot be redrawn
 * on this set's 24 grid without becoming a different mark, and it cannot be
 * exported to `icons/` without shipping another company's trademark inside an
 * MIT-licensed set. Anything that is a UI affordance still comes from the set.
 *
 * Both are the official marks at their official proportions, used to point at
 * the two services and nothing else, which is what each company's own brand
 * policy asks for.
 *
 * `fill="currentColor"` on solid shapes, so they inherit the bar's ink and its
 * hover the same way every other glyph in the panel does. They carry no stroke
 * at all, which is why they can sit next to a 2px keyline set without either
 * looking wrong: at 16px a solid mark reads as a logo rather than as an icon
 * drawn to the wrong weight.
 */
type LogoProps = Omit<SVGProps<SVGSVGElement>, "children">

export function GitHubLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

/**
 * The one that breaks the `currentColor` rule above, and has to.
 *
 * Figma's mark is five coloured shapes; drawn in one ink it is an unreadable
 * stack of rounded rectangles rather than a logo anyone recognises. The colours
 * are the official ones, and they stay fixed in both themes because they are a
 * trademark rather than part of this site's palette.
 *
 * That also means it is the only mark on the site that does not respond to the
 * theme, which is correct: a logo that changes colour with the page is not that
 * company's logo any more.
 */
export function FigmaLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 38 57"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z"
        style={{ fill: "#1abcfe" }}
      />
      <path
        d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z"
        style={{ fill: "#0acf83" }}
      />
      <path
        d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z"
        style={{ fill: "#ff7262" }}
      />
      <path
        d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
        style={{ fill: "#f24e1e" }}
      />
      <path
        d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
        style={{ fill: "#a259ff" }}
      />
    </svg>
  )
}

/**
 * Paper's mark, for the disabled tab in the design-files section.
 *
 * **Their geometry, not a version of it.** The path is lifted from the wordmark
 * Paper serves inline on paper.design, with the lettering beside it dropped and
 * the `viewBox` closed around what is left: 26 units square, one subpath, their
 * own `#81ACEC`. That is deliberate and it is the rule this file learned the hard
 * way: `VueLogo`, `SvelteLogo` and `AngularLogo` were drawn here by eye and then
 * deleted, because a logo drawn from memory is a slightly wrong logo, and a
 * slightly wrong logo is worse than no logo at all.
 *
 * In its brand colour and fixed in both themes, for the same reason Figma's is:
 * a trademark is not part of this site's palette. One flat blue rather than
 * Figma's five, so this one takes `fill` on the element and needs no per-path
 * `style`.
 */
/**
 * Figma's mark and the set's own, as one lockup, for the plugin.
 *
 * The plugin tab wants to say two things at once — whose editor it runs in and
 * whose icons it carries — and either mark alone says only one of them. Figma's
 * on its own is the tab beside it wearing the same logo; ours on its own is a
 * mark most readers have never seen attached to a word they have.
 *
 * Built by nesting both components inside one `<svg>` rather than by copying
 * their paths. `BrandMark` is the only place the logo is drawn, and
 * `public/logo/logo.svg` is already a copy that renders nowhere; a third would
 * be the one that goes stale. Nested `<svg>` elements take `x`/`y`/`width`/
 * `height` and establish their own viewport, so each mark keeps its own
 * viewBox and neither has to be re-solved against this one.
 *
 * Two numbers are deliberate. The marks are the same height, 40: both are
 * separate shapes with air between them, so neither outweighs the other the
 * way the old solid tile did at equal heights (it had to sit at 34). And the
 * gap is 15, which is 6px at the 16px this draws at. Neither mark carries side
 * bearing of its own, so the whole separation lives in this number and it has
 * been raised twice: 7 read as one crowded shape, and 10 still crowded Figma's
 * rightmost column. The thing being tuned is the *painted* gap, not the number,
 * so re-measure it at 16px rather than judging the viewBox.
 */
export function FigmaPluginLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 81.67 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <FigmaLogo x={0} y={0} width={26.67} height={40} />
      <BrandMark x={41.67} y={0} width={40} height={40} />
    </svg>
  )
}

export function PaperLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 26 26"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M15.9874 0H3.99685V3.99685H15.9874V15.9874H3.99685V3.99685L0 3.99687V15.9874V25.9795H3.99685H15.9874V15.9874H25.9795V3.99685V0H15.9874Z"
        style={{ fill: "#81acec" }}
      />
    </svg>
  )
}

export function XLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  )
}

/**
 * npm's square mark, for the download count above the landing page's headline.
 *
 * Drawn in its own brand colour, `#cb3837`, fixed in both themes, for the
 * reason Figma's and React's are: the red square is most of what makes the mark
 * npm's at 16px, and in the page's ink it is a grey tile with a notch. The path
 * is the published one from npm's entry in Simple Icons, not redrawn.
 */
export function NpmLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        style={{ fill: "#cb3837" }}
        d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"
      />
    </svg>
  )
}

/**
 * The first of the three framework marks on the landing page's install row.
 * Vue's and Svelte's are below it.
 *
 * Same rule as the three above: a logo is a fixed mark owned by someone else,
 * so these live here rather than in `@/components/icons` and are never exported
 * to `icons/`. They are used nominatively, to name the framework a chip stands
 * for, which is what every one of these projects' brand guidelines allows.
 *
 * **Drawn in its own brand colour**, like Figma's mark above and unlike every
 * glyph from the set: React's logo is React's, and the colour is most of what
 * makes it recognisable at 16px. `#61DAFB` is the official value and it is fixed
 * in both themes, for the reason the Figma note gives: a logo that changes
 * colour with the page is not that company's logo any more.
 *
 * Vue, Svelte and Angular were here too, drawn for a row of "coming soon" chips
 * that named three packages nobody had started. The chips went and these went
 * with them rather than sitting unused, which also retired two marks that were
 * hand-built approximations rather than the official paths. When a second
 * package genuinely ships, take that project's published SVG rather than
 * reconstructing one from memory: this mark is a circle and three ellipses 60°
 * apart, which is exact geometry, and most logos are not.
 */
export function ReactLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#61DAFB"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <circle cx="12" cy="12" r="2.05" fill="#61DAFB" stroke="none" />
      {/* Three orbits, 60° apart. The stroke is thin on purpose: the mark is a
          hairline atom, and drawing it at this set's 2px keyline would make it
          a different logo. */}
      <g strokeWidth="1">
        <ellipse cx="12" cy="12" rx="11" ry="4.2" />
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4.2"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4.2"
          transform="rotate(120 12 12)"
        />
      </g>
    </svg>
  )
}

/**
 * Vue's and Svelte's marks, for the two frameworks the set reaches through
 * Iconify rather than through a package of its own.
 *
 * **These are the two that were drawn by eye and deleted.** The note on
 * `ReactLogo` promised that when a second framework genuinely shipped they
 * would come back as the projects' own published paths rather than as
 * reconstructions, and this is that: both are simple-icons' current marks,
 * dropped in unchanged at their own 24-unit box, the same provenance as the
 * four social marks below. Neither has been re-solved against this set's grid,
 * which is the point.
 *
 * In their official colours and fixed in both themes, like React's above. A
 * framework chip is read at 16px, where colour is most of what identifies a
 * mark, and a trademark is not part of this site's palette. `#4FC08D` and
 * `#FF3E00` are simple-icons' recorded values, not eyeballed ones.
 *
 * Solid single paths carrying no stroke, so they take no `strokeWidth` of their
 * own and cannot be mistaken for glyphs from the set drawn at the wrong weight.
 */
export function VueLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#4FC08D"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M24,1.61H14.06L12,5.16,9.94,1.61H0L12,22.39ZM12,14.08,5.16,2.23H9.59L12,6.41l2.41-4.18h4.43Z" />
    </svg>
  )
}

export function SvelteLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#FF3E00"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M10.354 21.125a4.44 4.44 0 0 1-4.765-1.767 4.109 4.109 0 0 1-.703-3.107 3.898 3.898 0 0 1 .134-.522l.105-.321.287.21a7.21 7.21 0 0 0 2.186 1.092l.208.063-.02.208a1.253 1.253 0 0 0 .226.83 1.337 1.337 0 0 0 1.435.533 1.231 1.231 0 0 0 .343-.15l5.59-3.562a1.164 1.164 0 0 0 .524-.778 1.242 1.242 0 0 0-.211-.937 1.338 1.338 0 0 0-1.435-.533 1.23 1.23 0 0 0-.343.15l-2.133 1.36a4.078 4.078 0 0 1-1.135.499 4.44 4.44 0 0 1-4.765-1.766 4.108 4.108 0 0 1-.702-3.108 3.855 3.855 0 0 1 1.742-2.582l5.589-3.563a4.072 4.072 0 0 1 1.135-.499 4.44 4.44 0 0 1 4.765 1.767 4.109 4.109 0 0 1 .703 3.107 3.943 3.943 0 0 1-.134.522l-.105.321-.286-.21a7.204 7.204 0 0 0-2.187-1.093l-.208-.063.02-.207a1.255 1.255 0 0 0-.226-.831 1.337 1.337 0 0 0-1.435-.532 1.231 1.231 0 0 0-.343.15L8.62 9.368a1.162 1.162 0 0 0-.524.778 1.24 1.24 0 0 0 .211.937 1.338 1.338 0 0 0 1.435.533 1.235 1.235 0 0 0 .344-.151l2.132-1.36a4.067 4.067 0 0 1 1.135-.498 4.44 4.44 0 0 1 4.765 1.766 4.108 4.108 0 0 1 .702 3.108 3.857 3.857 0 0 1-1.742 2.583l-5.589 3.562a4.072 4.072 0 0 1-1.135.499m10.358-17.95C18.484-.015 14.082-.96 10.9 1.068L5.31 4.63a6.412 6.412 0 0 0-2.896 4.295 6.753 6.753 0 0 0 .666 4.336 6.43 6.43 0 0 0-.96 2.396 6.833 6.833 0 0 0 1.168 5.167c2.229 3.19 6.63 4.135 9.812 2.108l5.59-3.562a6.41 6.41 0 0 0 2.896-4.295 6.756 6.756 0 0 0-.665-4.336 6.429 6.429 0 0 0 .958-2.396 6.831 6.831 0 0 0-1.167-5.168Z" />
    </svg>
  )
}

/**
 * Vue's and Svelte's marks overlapped into one, for the one section on
 * `/install` that is about both.
 *
 * Zafar sent the reference, 24 Sep 2026: HTML5's shield with Vite's mark laid
 * over its lower right corner. Side by side, the pair was twice as wide as
 * every other mark it stood in a column with, so its title started a mark's
 * width further in than the ten around it. Overlapped, it takes one mark's box
 * and the titles line up again.
 *
 * Nested `<svg>`s, the way `FigmaPluginLogo` builds its lockup, so neither
 * mark's path is copied or re-solved: each is the published one at 18 of this
 * box's 24 units, Vue top left and Svelte bottom right and in front, about the
 * share each takes in the reference.
 *
 * **Vue is cut away around Svelte**, so where Svelte crosses Vue's point the
 * two read as two shapes rather than one tangle. The reference needs no gap
 * because Vite's mark is a solid wedge; Svelte's is a ribbon with holes, and
 * Vue showed through them. It is a mask, not Svelte drawn fat in the page's
 * white behind itself, which was the first attempt: that filled Svelte's holes
 * and printed a white blob wherever the mark sat on grey, which is the
 * contents rail's current row. A mask cuts to transparent on any ground.
 *
 * The mask's id comes from `useId`, because this mark is on the page three
 * times (the title, the rail, the chips) and two of those are `display: none`
 * at any width. A shared id resolves to the first element carrying it, and a
 * mask inside a hidden subtree does not render, so a fixed id would leave the
 * copy that is showing pointing at a mask that is not.
 */
export function VueSvelteLogo(props: LogoProps) {
  const cut = useId()
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <mask
          id={cut}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={24}
          height={24}
        >
          <rect width={24} height={24} fill="white" />
          <SvelteLogo
            x={6}
            y={6}
            width={18}
            height={18}
            fill="black"
            stroke="black"
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <g mask={`url(#${cut})`}>
        <VueLogo x={0} y={0} width={18} height={18} />
      </g>
      <SvelteLogo x={6} y={6} width={18} height={18} />
    </svg>
  )
}

/**
 * shadcn/ui's and Vite's marks, for the section titles on `/install`.
 *
 * **shadcn/ui's is its app mark, the two slashes knocked out of a rounded
 * tile.** It was simple-icons' bare slashes at first, which is the wordmark's
 * glyph and not what a reader recognises at 16px (Zafar, 24 Sep 2026: "your
 * shadcn logo is wrong", with the tile beside it). shadcn publishes no SVG of
 * the tile, only its app icons as PNGs, so it is assembled from what is
 * published rather than traced: the slashes are the `logo` in shadcn-ui/ui's
 * `apps/v4/components/icons.tsx`, verbatim in their own 256 box, nested at
 * the size and place `apple-touch-icon.png` puts them. That icon's slashes
 * span 96 of its 180px, cap to cap, where the logo's span 200 of 256 units, so
 * the logo box is 68% of the tile and centred: 16.4 of 24, from 3.8. The PNG
 * is square because the platform rounds it; the 5-unit corner is the rounding
 * the reference shows.
 *
 * In the page's ink rather than fixed black, tile in `--foreground` and slashes
 * in `--background`, so it inverts on the dark theme instead of vanishing into
 * it. shadcn's own site draws its mark in the ink too, and the tile keeps its
 * ink in the contents rail, where a glyph beside it is muted, because it is a
 * logo and not one of the set's glyphs.
 *
 * Vite's is simple-icons 16.32.0, dropped in unchanged, the current bracketless
 * mark in its recorded `#9135FF`, fixed in both themes like the other framework
 * marks. It stands for the build-time section because that section's config is
 * Vite's; unplugin has no mark in simple-icons, and one drawn from its site by
 * eye is the thing this file stopped doing.
 */
export function ShadcnLogo(props: LogoProps) {
  const slash = {
    fill: "none",
    strokeLinecap: "round",
    strokeWidth: 32,
    style: { stroke: "var(--background)" },
  } as const
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect
        width={24}
        height={24}
        rx={5}
        style={{ fill: "var(--foreground)" }}
      />
      <svg x={3.8} y={3.8} width={16.4} height={16.4} viewBox="0 0 256 256">
        <line x1={208} y1={128} x2={128} y2={208} {...slash} />
        <line x1={192} y1={40} x2={40} y2={192} {...slash} />
      </svg>
    </svg>
  )
}

export function ViteLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#9135FF"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z" />
    </svg>
  )
}

/**
 * The other set's mark, for the section on `/install` about moving off it.
 *
 * Zafar asked for it there by name, 24 Sep 2026: the section is the one place
 * the site names that set, in its title, and a reader arriving from it scans
 * for its logo the way a Vue reader scans for Vue's. The name stays out of
 * this file and the export for the same reason it stays out of everything
 * else: this component is not the place that decision gets made.
 *
 * simple-icons 16.32.0, dropped in unchanged at its own 24-unit box, in its
 * recorded `#F56565` and fixed in both themes like the framework marks.
 */
export function OtherSetLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#F56565"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18.483 1.123a1.09 1.09 0 0 0-.752.362 1.09 1.09 0 0 0 .088 1.54 11.956 11.956 0 0 1 4 8.946 7.62 7.62 0 0 1-7.637 7.636 7.62 7.62 0 0 1-7.637-7.636 3.255 3.255 0 0 1 3.273-3.273c1.82 0 3.273 1.45 3.273 3.273a1.09 1.09 0 0 0 1.09 1.09 1.09 1.09 0 0 0 1.092-1.09c0-3-2.455-5.455-5.455-5.455s-5.454 2.455-5.454 5.455c0 5.408 4.408 9.818 9.818 9.818 5.41 0 9.818-4.41 9.818-9.818A14.16 14.16 0 0 0 19.272 1.4a1.09 1.09 0 0 0-.789-.277ZM9.818 2.15C4.408 2.151 0 6.561 0 11.97a14.16 14.16 0 0 0 4.8 10.637 1.09 1.09 0 0 0 1.54-.096 1.09 1.09 0 0 0-.095-1.54 11.957 11.957 0 0 1-4.063-9 7.62 7.62 0 0 1 7.636-7.637 7.62 7.62 0 0 1 7.637 7.636 3.256 3.256 0 0 1-3.273 3.273 3.256 3.256 0 0 1-3.273-3.273 1.09 1.09 0 0 0-1.09-1.09 1.09 1.09 0 0 0-1.092 1.09c0 3 2.455 5.455 5.455 5.455s5.454-2.455 5.454-5.455c0-5.408-4.408-9.818-9.818-9.818z" />
    </svg>
  )
}

/**
 * The four networks the share menu can hand a link to, beyond X.
 *
 * Same rule as every mark above, and it is the rule that matters most here:
 * **these are the projects' own published paths, not versions of them.** All
 * four were taken from simple-icons, which tracks each company's current
 * official mark, and dropped in unchanged at their own 24-unit box. The note on
 * `ReactLogo` says why that is not fussiness: `VueLogo`, `SvelteLogo` and
 * `AngularLogo` were drawn here by eye and then deleted, because a logo drawn
 * from memory is a slightly wrong logo, and a slightly wrong logo beside four
 * correct ones is the thing a reader notices without being able to say what is
 * wrong.
 *
 * All four are single-path monochrome marks, so unlike Figma's and Paper's they
 * take `currentColor` and inherit whatever ink the row they sit in is using.
 * The share menu tints them per network on hover, which it can only do because
 * they are drawn in one ink to begin with.
 *
 * They are used nominatively, to name the destination a share row opens, which
 * is what each company's brand policy allows. None of them is exported to
 * `icons/`: shipping another company's trademark inside an MIT-licensed set is
 * the one thing this file exists to prevent.
 */
export function ThreadsLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
    </svg>
  )
}

export function BlueskyLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026" />
    </svg>
  )
}

export function LinkedInLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function RedditLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z" />
    </svg>
  )
}

/**
 * The marks of the maker's other projects, for `MAKER_PROJECTS` in
 * `lib/site-chrome.ts`.
 *
 * In `currentColor`, all of them, so they sit in the bar's menu, the footer and
 * the landing page's cards in the same ink as GitHub's and X's. That is each
 * project's own rule rather than this site's: Overflow's mark is drawn in
 * `currentColor` on its own site, Preline's turns white in its own dark theme,
 * and cilo's has a one-ink form of its own for stamps and small sizes, so none
 * is a fixed colour the way Figma's five are.
 *
 * The paths are each project's published mark, not redrawn: Overflow's from its
 * `lib/brand-mark.json`, Preline's the symbol half of its wordmark, cropped to
 * the square it sits in, cilo's the plates of its `components/cilo-logo.tsx`.
 */
export function OverflowLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M26.7727 20C26.7727 30.7696 18.0423 39.5 7.27273 39.5C4.89047 39.5 2.60902 39.073 0.5 38.2919V1.70814C2.60902 0.926961 4.89047 0.5 7.27273 0.5C18.0423 0.5 26.7727 9.23045 26.7727 20Z"
        stroke="currentColor"
      />
      <path
        d="M14.9545 20C14.9545 23.5723 12.1888 26.4986 8.68176 26.7546V13.2454C12.1888 13.5014 14.9545 16.4277 14.9545 20Z"
        stroke="currentColor"
      />
      <path
        d="M11.8181 20C11.8181 17.4618 11.2402 15.1261 10.2711 13.2727C9.99888 13.0909 9.19994 12.7273 8.18176 12.7273C9.09298 14.7309 9.63631 17.256 9.63631 20C9.63631 22.744 9.09298 25.2691 8.18176 27.2727C9.05449 27.2727 9.93827 26.9091 10.2711 26.7273C11.2402 24.8739 11.8181 22.5382 11.8181 20Z"
        fill="currentColor"
        fillOpacity={0.2}
      />
      <path
        d="M0 38.1818C5.92652 34.8637 10 27.9684 10 20C10 12.0316 5.92652 5.13625 0 1.81818V38.1818Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function PrelineLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 2 26 26"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M1 28V15C1 8.37258 6.37258 3 13 3C19.6274 3 25 8.37258 25 15C25 21.6274 19.6274 27 13 27H12"
        stroke="currentColor"
        strokeWidth={2}
      />
      <path
        d="M5 28V15.16C5 10.6534 8.58172 7 13 7C17.4183 7 21 10.6534 21 15.16C21 19.6666 17.4183 23.32 13 23.32H12"
        stroke="currentColor"
        strokeWidth={2}
      />
      <circle cx="13" cy="15.0214" r="5" fill="currentColor" />
    </svg>
  )
}

/**
 * The marks above, filed under each project's `id`. Partial on purpose: a
 * project added to the list before its mark is drawn renders by name alone.
 */
/**
 * The marks on the package pages, `/mcp` and `/react-native-icons`: the tools
 * the set plugs into, named so a reader finds their own at a glance.
 *
 * Each is the company's published path, read off Simple Icons on 20 Dec 2026
 * and not redrawn. Claude's keeps its orange. The other four are published in
 * black, so they take the text colour, which is what keeps them visible in the
 * dark theme.
 */
export function ClaudeLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        style={{ fill: "#D97757" }}
        d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
      />
    </svg>
  )
}

/** OpenAI's, for the Codex tab on `/mcp`. */
export function OpenAILogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  )
}

/** Cursor's, for its tab on `/mcp`. */
export function CursorLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
    </svg>
  )
}

/** Expo's, for its tab on `/react-native-icons`. */
export function ExpoLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M0 20.084c.043.53.23 1.063.718 1.778.58.849 1.576 1.315 2.303.567.49-.505 5.794-9.776 8.35-13.29a.761.761 0 011.248 0c2.556 3.514 7.86 12.785 8.35 13.29.727.748 1.723.282 2.303-.567.57-.835.728-1.42.728-2.046 0-.426-8.26-15.798-9.092-17.078-.8-1.23-1.044-1.498-2.397-1.542h-1.032c-1.353.044-1.597.311-2.398 1.542C8.267 3.991.33 18.758 0 19.77Z" />
    </svg>
  )
}

/** The Model Context Protocol's, the mark the MCP page opens under. */
export function McpLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245" />
    </svg>
  )
}

/**
 * cilo's mark in its own one-ink form: the four plates of the C (top arm, left
 * plate, bottom arm, the panel) in `currentColor`, and no lights. That is the
 * form cilo draws for a stamp or a row's 16px, where the panel's fifteen
 * orange lights are sub-pixel noise. The 85 by 100 mark sits centred in a
 * square, the frame of cilo's own favicon.
 */
export function CiloLogo(props: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-7.5 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13.5 11.5 25 0h51.5l8 8v8H36l-9 9Z" />
      <path d="M12.9 12.1 26.4 25.6 21 31v63.5L0 73.5V25Z" />
      <path d="M21.6 71.5 35 85h49.5v6.5l-8 8H26.6l-5-5Z" />
      <path d="M8 44 21 31v64L8 82Z" />
    </svg>
  )
}

export const MAKER_LOGOS: Partial<
  Record<string, (props: LogoProps) => React.ReactElement>
> = {
  overflow: OverflowLogo,
  preline: PrelineLogo,
  cilo: CiloLogo,
}

/**
 * The tag a `soon` project wears in place of its address or arrow. Outlined
 * rather than filled, like the New badge in the preview panel, so it reads as
 * a note on the name rather than one more button.
 */
export function MakerSoon() {
  return (
    <span className="rounded-full border border-border px-1.5 text-[10px] leading-4 font-medium whitespace-nowrap text-muted-foreground">
      Coming soon
    </span>
  )
}

/** A project's mark, or nothing if it has none yet. */
export function MakerMark({
  project,
  ...props
}: LogoProps & { project: MakerProject }) {
  const Logo = MAKER_LOGOS[project.id]

  return Logo ? <Logo {...props} /> : null
}

/**
 * The apps redrawn on `/everyday-apps`, each naming its own screen there and
 * nothing else. In their own colours, for the reason `FigmaLogo` gives.
 */
export function YouTubeLogo(props: LogoProps) {
  return (
    <svg viewBox="0 3 24 18" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#f03"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814Z"
      />
      <path fill="#fff" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  )
}

export function BookingLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="24" rx="5" fill="#003b95" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M5.6 5.5h5.1c2.5 0 4 1.2 4 3.2 0 1.3-.6 2.2-1.6 2.7 1.4.4 2.2 1.5 2.2 3.1 0 2.4-1.7 3.9-4.5 3.9H5.6V5.5Zm2.9 2.4v2.7h1.9c.9 0 1.4-.5 1.4-1.4 0-.8-.5-1.3-1.4-1.3H8.5Zm0 4.9v3.2h2.2c1 0 1.6-.6 1.6-1.6s-.6-1.6-1.6-1.6H8.5Z"
      />
      <circle cx="17.9" cy="16.8" r="1.6" fill="#00b9ff" />
    </svg>
  )
}

export function SpotifyLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#1ed760"
        d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0Zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02Zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2Zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3Z"
      />
    </svg>
  )
}

export function WhatsAppLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#25d366"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
      />
    </svg>
  )
}

export function InstagramLogo(props: LogoProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <radialGradient id={id} cx="30%" cy="107%" r="140%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset=".08" stopColor="#fdf497" />
          <stop offset=".42" stopColor="#fd5949" />
          <stop offset=".62" stopColor="#d6249f" />
          <stop offset="1" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeWidth="1.7">
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
      </g>
      <circle cx="16.5" cy="7.5" r="1.05" fill="#fff" />
    </svg>
  )
}

export function GoogleMapsLogo(props: LogoProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <clipPath id={`${id}a`}>
          <path
            clipRule="evenodd"
            d="M12 0a9.4 9.4 0 0 1 9.4 9.4c0 2.9-1.3 5.1-3.1 7.1-2.2 2.4-3.9 4.5-5 6.7-.5 1-2.1 1-2.6 0-1.1-2.2-2.8-4.3-5-6.7-1.8-2-3.1-4.2-3.1-7.1A9.4 9.4 0 0 1 12 0Zm0 4.35a5.05 5.05 0 1 0 0 10.1 5.05 5.05 0 0 0 0-10.1Z"
          />
        </clipPath>
        <filter id={`${id}b`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>
      <g clipPath={`url(#${id}a)`}>
        <path fill="#4fb768" d="M0 0h24v24H0z" />
        <g filter={`url(#${id}b)`}>
          <circle cx="3.6" cy="13" r="3.6" fill="#f7cf3d" />
          <circle cx="14" cy="-.5" r="6.8" fill="#4a86f8" />
          <circle cx="2.8" cy="6" r="4.6" fill="#ef5648" />
          <circle cx="7.4" cy="1.6" r="2" fill="#9577dd" />
        </g>
      </g>
    </svg>
  )
}

export function GmailLogo(props: LogoProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 256 204" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient
          id={`${id}a`}
          x1="165"
          x2="165"
          y1="44"
          y2="166"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#60d673" />
          <stop offset="0.17" stopColor="#42c868" />
          <stop offset="0.39" stopColor="#0ebc5f" />
          <stop offset="0.62" stopColor="#00a9bb" />
          <stop offset="0.86" stopColor="#3c90ff" />
          <stop offset="1" stopColor="#3186ff" />
        </linearGradient>
        <linearGradient
          id={`${id}b`}
          x1="8"
          x2="184"
          y1="46.13"
          y2="46.13"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.08" stopColor="#ff63a0" />
          <stop offset="0.3" stopColor="#fc413d" />
          <stop offset="0.5" stopColor="#fc413d" />
          <stop offset="0.65" stopColor="#fc413d" />
          <stop offset="0.72" stopColor="#fc5c30" />
          <stop offset="0.86" stopColor="#feb10c" />
          <stop offset="0.91" stopColor="#fec700" />
          <stop offset="0.96" stopColor="#ffdb0f" />
        </linearGradient>
      </defs>
      <g transform="matrix(1.454542, 0, 0, 1.454542, -11.636063, -37.817696)">
        <path
          fill={`url(#${id}a)`}
          d="M146 44h38v110c0 6.627-5.373 12-12 12h-20a6 6 0 0 1-6-6z"
        />
        <path
          fill="#fc413d"
          d="M46 44H8v110c0 6.627 5.373 12 12 12h20a6 6 0 0 0 6-6z"
        />
        <path
          fill={`url(#${id}b)`}
          d="M39.226 30.456c-8.033-6.752-20.018-5.714-26.77 2.319-6.752 8.032-5.714 20.017 2.319 26.77l76.078 63.949a8 8 0 0 0 10.295 0l76.078-63.95c8.032-6.752 9.07-18.737 2.318-26.77-6.752-8.032-18.737-9.07-26.769-2.318L96 78.18z"
        />
      </g>
    </svg>
  )
}

export function TelegramLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <circle cx="12" cy="12" r="12" fill="#2aabee" />
      <path
        fill="#fff"
        d="M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z"
      />
    </svg>
  )
}

/**
 * Codex wears OpenAI's own mark, as ChatGPT does. The two stand in one row on
 * the everyday apps page, so this one is the mark in white on black.
 */
export function CodexLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect
        x=".25"
        y=".25"
        width="23.5"
        height="23.5"
        rx="5.5"
        fill="#0d0d0d"
        stroke="#fff"
        strokeOpacity=".2"
        strokeWidth=".5"
      />
      <OpenAILogo x="3.5" y="3.5" width="17" height="17" color="#fff" />
    </svg>
  )
}

/** The iPhone's Camera: a dark camera on its light grey tile. */
export function CameraLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="24" rx="5.5" fill="#c9c9ce" />
      <path
        fill="#1c1c1e"
        d="M4 9.2c0-1 .8-1.8 1.8-1.8h2l1-1.4c.3-.5.8-.7 1.3-.7h3.8c.5 0 1 .2 1.3.7l1 1.4h2c1 0 1.8.8 1.8 1.8v6.6c0 1-.8 1.8-1.8 1.8H5.8c-1 0-1.8-.8-1.8-1.8Z"
      />
      <circle cx="12" cy="12.4" r="3.6" fill="#c9c9ce" />
      <circle cx="12" cy="12.4" r="2.6" fill="#1c1c1e" />
      <circle cx="17.6" cy="9.7" r=".8" fill="#ffcc00" />
    </svg>
  )
}

/** Flighty: a white airliner, climbing, on a near-black tile. */
export function FlightyLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect
        x=".25"
        y=".25"
        width="23.5"
        height="23.5"
        rx="5.5"
        fill="#17181c"
        stroke="#fff"
        strokeOpacity=".2"
        strokeWidth=".5"
      />
      <path
        fill="#fff"
        transform="rotate(45 12 12)"
        d="M12 3.2c.8 0 1.3 1.2 1.3 2.7v3.600l6.500 4.200v1.700l-6.500-2v4.100l1.900 1.500v1.200L12 19.400l-3.200.8V19l1.900-1.500v-4.100l-6.500 2v-1.700l6.500-4.200V5.900c0-1.500.5-2.700 1.300-2.700Z"
      />
    </svg>
  )
}

/** Photoshop: its two letters, light blue on dark, drawn so no font is needed. */
export function PhotoshopLogo(props: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="24" rx="5.5" fill="#001e36" />
      <path
        fill="none"
        stroke="#31a8ff"
        strokeWidth="1.8"
        d="M6.6 16.4V8.5h2.3c1.75 0 2.8.95 2.8 2.45s-1.05 2.5-2.8 2.5H6.6M17.6 11.15c-.55-.3-1.15-.45-1.8-.45-1.05 0-1.65.4-1.65 1.1 0 1.65 3.75.8 3.75 2.75 0 .85-.75 1.35-1.95 1.35-.8 0-1.55-.2-2.15-.55"
      />
    </svg>
  )
}
