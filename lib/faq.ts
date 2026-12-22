/**
 * The questions `/` and `/install` answer, and the one rule they follow.
 *
 * Three sets of questions exist on the site: the per-icon one in
 * `lib/icon-pages.ts`, built from a drawing's own facts and living beside them,
 * and the two here.
 *
 * `homeFaq` is a restored `siteFaq`, which asked nine questions under the icon
 * grid until that section was dropped and took its `FAQPage` node with it. It is
 * back because the landing page now has the sections to back it, and it is
 * shorter than the original by two: the lucide question moved to `/install`,
 * where the answer is an import change rather than a claim about this page, and
 * the contributing question went with it, because nothing on `/` is about
 * contributing.
 *
 * **Every answer has to be backed by the page it sits on.** Structured data may
 * only describe what is there, and the answers below are the page's own prose
 * compressed rather than new claims.
 *
 * One fact used to constrain them: neither `@keyline-icons/react` nor
 * `@keyline-icons/cli` was on npm, `/install` said so in a callout, and every
 * answer mentioning the package had to repeat it or the page and its own FAQ
 * would disagree. All three packages published at v0.1.0, the callout came out
 * with them, and the answers here came out at the same time. The rule that
 * survives is the general one: an answer may not promise an install the page
 * does not offer, in either direction.
 *
 * **`homeFaq` never took a position on it**, which is why it needed no edit. Its
 * install-shaped answers describe taking an icon from the browser or the whole
 * set as React components, and send anyone who wants the specifics to
 * `/install`, which owns them. That was written to survive the publish and did.
 *
 * The set's own Figma file went the same way. `/`'s Figma answer was written to
 * survive it too: it says the set is drawn in one Figma file and that the
 * repository is what is public, which was true before publishing and is true
 * after. `iconFaq` was the one stating the negative outright, so when
 * `SET_FIGMA_URL` was filled in with the Community file, that answer moved and
 * this one did not need to.
 */
import {
  ICONIFY_PREFIX,
  MCP_PACKAGE,
  metroRootSize,
  REACT_NATIVE_PACKAGE,
  REACT_PACKAGE,
  SVELTE_PACKAGE,
  VUE_PACKAGE,
} from "@/lib/icon-code"
import {
  SET_LICENSE_NAME,
  SET_REPO_URL,
  SET_TAGLINE,
  SET_TITLE,
} from "@/lib/site-chrome"

/** One question and its answer, as plain text. See `components/faq.tsx`. */
export type FaqEntry = { question: string; answer: string }

const repo = SET_REPO_URL.replace("https://", "")

/**
 * `/`'s questions: the ones asked before deciding to take a set at all.
 *
 * Every answer here is a section of the landing page compressed, and that is the
 * rule rather than a description: the page emits this same array as `FAQPage`
 * structured data, so an answer with no section behind it is markup describing a
 * page that does not exist. The mapping, so the next person can check it:
 *
 * - what it is, how many, why the styles differ → the hero and its fact cards
 * - free for commercial work → the hero's licence card
 * - shadcn/ui, installing → "Works in your stack" and the demos
 * - square and circle → "Square and circle containers"
 * - rounded and sharp → "Rounded and sharp corners"
 * - Figma → "Design files"
 *
 * Drop a section and the matching question goes with it.
 *
 * Every number is derived from what was counted off disk, never typed, which is
 * the same rule the page's own copy follows.
 */
export function homeFaq({
  total,
  byStyle,
  files,
  containers,
}: {
  total: number
  /** How many drawings exist per style, in weight order. One treatment. */
  byStyle: { style: string; count: number }[]
  /**
   * Every SVG under `icons/`, both corner treatments, counted by the page.
   *
   * It was the sum of `byStyle` and that stopped being the same number when
   * sharp landed: the per-style counts describe one treatment, because coverage
   * is a fact about a drawing rather than about its corners, while a count of
   * files is a claim about the directory. Passed in rather than derived here,
   * so the page and this answer cannot arrive at two different totals.
   */
  files: number
  /** How many icons wear each container prefix. */
  containers: { square: number; circle: number }
}): FaqEntry[] {
  const stroke = byStyle.find((entry) => entry.style === "stroke")?.count ?? 0

  return [
    {
      question: `What is ${SET_TITLE}?`,
      answer:
        `A free icon set: ${total.toLocaleString("en-US")} icons drawn on one 24×24 grid, each in four styles: ` +
        `stroke, two-tone, duotone and fill, with rounded or sharp corners. ${SET_TAGLINE}, released under ` +
        `the ${SET_LICENSE_NAME}.`,
    },
    {
      question: `How many icons are there, and what are the four styles?`,
      answer:
        `${byStyle.map((entry) => `${entry.count.toLocaleString("en-US")} ${entry.style}`).join(", ")}, each cut with rounded ` +
        `and with sharp corners, so ${files.toLocaleString("en-US")} SVGs in total. ` +
        `Stroke is the drawing the others start from. Two-tone keeps that outline over a 40% plate, which ` +
        `is what duotone meant until 0.9.0. Duotone drops the outline and puts the part that matters in ` +
        `black over a grey body. Fill is solid. Since 1.0.0 every name comes in all four.`,
    },
    {
      question: `Are the icons free to use in commercial projects?`,
      answer:
        `Yes. The set is released under the ${SET_LICENSE_NAME}, which covers commercial work, client work ` +
        `and products you sell, with no per-seat terms and no subscription. The LICENSE file in the ` +
        `repository is the actual grant and governs.`,
    },
    {
      question: `Do these work with shadcn/ui?`,
      answer:
        `That is what they are drawn for. The set uses the same 24×24 box and the same 2px keyline that ` +
        `shadcn/ui's defaults assume, so an icon lands correctly at size-4 inside a Button with no ` +
        `adjustment to your components. This whole site is built with them, which is the same claim tested ` +
        `end to end rather than asserted.`,
    },
    {
      question: `Do I have to install anything?`,
      answer:
        `Not to use one icon. Open any drawing in the browser and take it as SVG or JSX, at whatever size ` +
        `and stroke width you have set, then paste it into a component. For the whole set as React ` +
        `components there is ${REACT_PACKAGE}, one component per icon generated from the same files, and ` +
        `the install page covers how to get it.`,
    },
    {
      question: `Why do some icons come in square and circle versions?`,
      answer:
        `Because a container is a different icon, not a style of one: ${containers.square} of the ` +
        `${stroke.toLocaleString("en-US")} drawings come in a square- form and ${containers.circle} in a circle-, wrapping the base ` +
        `glyph rather than replacing it. The container also gives a glyph the enclosed area a duotone or a ` +
        `fill needs, which is why a boxed variant can show a glyph solid that the bare drawing only outlines.`,
    },
    {
      /*
        Under the containers question because the sections are in that order on
        the page, and the two answers lean on each other: a container is a
        different icon and a corner treatment is not, which is the distinction
        this one opens with and that one closes with.
      */
      question: `What is the difference between the rounded and sharp icons?`,
      answer:
        `Only the corners and the stroke caps. All ${total.toLocaleString("en-US")} drawings are cut both ways, in every ` +
        `style they carry, so the two are one set with a switch on it rather than two sets: same ` +
        `names, same 24×24 grid, same coverage in stroke, two-tone, duotone and fill. Rounded takes a radius ` +
        `off one ladder at every corner and ends each stroke round; sharp takes every corner to a ` +
        `true point and squares every cap. The ink reaches exactly as far either way, so nothing in ` +
        `a layout moves when you swap one for the other.`,
    },
    {
      question: `Is there a Figma file?`,
      answer:
        `The set is drawn in one Figma file, as a component set per icon with three variant properties on ` +
        `it: Container, Style and Corners. What is public today is the repository at ${repo}: raw/ holds the export of ` +
        `every variant straight out of Figma, under the name Figma gives it, and icons/ holds the normalised ` +
        `SVGs the site, the React components and the packages are all built from.`,
    },
  ]
}

/**
 * `/install`'s questions: the ones asked with an editor already open.
 *
 * Each is answered somewhere on that page in longer form. This section is the
 * short answer for someone scanning, and the machine-readable copy of it; if a
 * question here has no section above it, the section is what is missing, not
 * the answer.
 */
export function installFaq(): FaqEntry[] {
  return [
    {
      question: `Do I need to install anything to use one icon?`,
      answer:
        `No. The icon browser copies any drawing as SVG or JSX at the size and stroke width you set, and ` +
        `pasting that into a component is the whole install. Every drawing colours from currentColor, so it ` +
        `needs no fill or stroke attribute of your own.`,
    },
    {
      question: `Which package do I install for React?`,
      answer:
        `${REACT_PACKAGE}, which generates one component per icon from the same SVGs, so the two cannot ` +
        `disagree. Each style is its own entry point, and the drawings are also in icons/ in the ` +
        `repository at ${repo} if you would rather copy them than install anything.`,
    },
    {
      question: `Does it work in React Native?`,
      answer:
        `Yes, as ${REACT_NATIVE_PACKAGE}, installed next to react-native-svg, and in Expo too. The names ` +
        `and entry points are the same as ${REACT_PACKAGE}, so shared code changes the package name and ` +
        `nothing else. A native view has no CSS to inherit from, so colour is a color prop rather than ` +
        `currentColor.`,
    },
    {
      question: `Why does each style have its own import path?`,
      answer:
        `So an app ships only the styles it imports. Every name is in all four, and the import path picks ` +
        `the look: ${REACT_PACKAGE}/two-tone for the outline over a plate, ${REACT_PACKAGE}/duotone for the ` +
        `grey body with black detail. Code that imported /duotone before 1.0.0 and wants the old look ` +
        `changes the path to /two-tone.`,
    },
    {
      question: `How do I size an icon inside a shadcn/ui Button?`,
      answer:
        `Button sizes nested SVGs itself, with [&_svg:not([class*='size-'])]:size-4, which reads: make any ` +
        `nested icon 16px unless it already carries a size- class. So a bare icon is 16px, a size prop is ` +
        `overridden by that class, and className="size-6" is what actually changes it. Sidebar and ` +
        `DropdownMenu use the same rule without the exception clause, so there your own class will not win.`,
    },
    {
      question: `What stroke width should I use?`,
      answer:
        `Two, which is what the set is drawn and tested at on the 24 grid, including at 16px where the ` +
        `tighter drawings had to be opened up to survive. Lighter weights are for large decorative use; ` +
        `below 16px they break the drawings up rather than refine them, because the gaps between elements ` +
        `were measured against a 2-unit keyline.`,
    },
    {
      question: `How do I switch from lucide?`,
      answer:
        `Change the import. Both sets are 24×24 with a 2px keyline and a currentColor stroke, so the markup ` +
        `stays as it is. One prop has no equivalent here: lucide's absoluteStrokeWidth. The stroke scales ` +
        `with the icon instead, which is what keeps an enlarged keyline looking drawn rather than hairline.`,
    },
    {
      question: `Can I use the set without React?`,
      answer:
        `Yes, two ways. The set is on Iconify as ${ICONIFY_PREFIX}, so ${VUE_PACKAGE}, ${SVELTE_PACKAGE} ` +
        `and the iconify-icon web component cover Vue, Svelte, Angular, Solid and plain HTML between them, ` +
        `none of them a package of ours. Or take the files: icons/<style>/<name>.svg in the repository are ` +
        `plain normalised SVGs with no wrapper, no ids and no classes to strip out. Treat those as build ` +
        `output: to change a drawing, change it in raw/ and rebuild.`,
    },
    {
      question: `Is the set free for commercial use?`,
      answer:
        `Yes. It is released under the ${SET_LICENSE_NAME}, which covers commercial and client work. The ` +
        `licence asks that its notice travels with copies of the set itself rather than with a product that ` +
        `happens to use an icon; the LICENSE file in the repository is the actual grant.`,
    },
  ]
}

/**
 * `/mcp`'s questions: what it is, what it needs, and the one client it does
 * not fit, since a server that only runs on your machine is no use to a chat
 * in a browser tab and the page is the place to say so.
 */
export function mcpFaq(icons: number): FaqEntry[] {
  return [
    {
      question: `What does an icon MCP server do?`,
      answer:
        `It is a small program your coding agent starts and asks questions. This one carries every Keyline ` +
        `icon, so the agent can search the set, read a drawing and get its import line, instead of guessing ` +
        `at a name that may not exist.`,
    },
    {
      question: `Do I need an API key or an account?`,
      answer:
        `No. npx downloads ${MCP_PACKAGE} from npm the first time, and all ` +
        `${icons.toLocaleString("en-US")} icons are inside it. The server itself makes no network requests.`,
    },
    {
      question: `Which agents does it work with?`,
      answer:
        `Any that can start a local MCP server, Claude Code, Codex and Cursor among them. It runs on your ` +
        `own machine, so a chat in a browser tab that can only connect to a web address cannot use it.`,
    },
    {
      question: `Does my project have to use React?`,
      answer:
        `No. The agent can take the SVG itself and paste it into any project. React is the one framework ` +
        `the server also writes the import line for.`,
    },
    {
      question: `How do I get duotone, fill or sharp icons?`,
      answer:
        `Say so when you ask, "use the sharp duotone icons" for example. The SVG and the React import both ` +
        `take a style and a corner, and an agent told nothing gets rounded stroke.`,
    },
    {
      question: `How do I update it?`,
      answer:
        `Add @latest to the package name in your client's config, ${MCP_PACKAGE}@latest, and npx checks npm ` +
        `for a newer version each time the agent starts.`,
    },
  ]
}

/**
 * `/react-icons`' questions. The first is the one the address invites: most
 * people typing "react icons" mean the npm package of that name, and the
 * honest thing is to say at once that this is something else.
 */
export function reactFaq(icons: number): FaqEntry[] {
  return [
    {
      question: `Is this the react-icons package on npm?`,
      answer:
        `No. react-icons gathers many sets by different people into one package. This is one set of ` +
        `${icons.toLocaleString("en-US")} icons drawn on one grid, installed as ${REACT_PACKAGE}.`,
    },
    {
      question: `Do the icons work in Next.js Server Components?`,
      answer:
        `Yes. Each icon is a plain function that returns an svg element, with no context and no ` +
        `"use client" of its own, so it renders on the server and in the browser alike.`,
    },
    {
      question: `Does importing one icon ship them all?`,
      answer:
        `Not in production. The package is marked free of side effects, so a build keeps the icons you ` +
        `import and drops the rest. A dev server does not, so in a Client Component import each icon from ` +
        `its own path, such as ${REACT_PACKAGE}/icons/check.`,
    },
    {
      question: `How do I change the size, colour or stroke width?`,
      answer:
        `size sets the width and height, strokeWidth sets the line, and colour follows the text around the ` +
        `icon. A className works too, so size-4 and text-muted-foreground do what they do anywhere else.`,
    },
    {
      question: `Is there a provider to set up?`,
      answer:
        `No. There is nothing to wrap your app in. To give every icon the same size, put a class on the ` +
        `element around them or export your own component with the props you want.`,
    },
    {
      question: `Can I use them in a commercial product?`,
      answer:
        `Yes. The set is released under the ${SET_LICENSE_NAME}, which covers commercial and client work, ` +
        `and an app that uses the icons does not have to credit them.`,
    },
  ]
}

/** `/react-native-icons`' questions, from the package's own README. */
export function reactNativeFaq(icons: number): FaqEntry[] {
  return [
    {
      question: `Do the icons work in Expo?`,
      answer:
        `Yes, web included. The package draws through react-native-svg, and npx expo install picks the ` +
        `version of it that your SDK expects.`,
    },
    {
      question: `Why is my icon black?`,
      answer:
        `A native view has no text colour to pass down, so an icon starts at black. Pass color, from your ` +
        `theme for example, and the grey parts of two-tone and duotone follow it.`,
    },
    {
      question: `Will one icon add all ${icons.toLocaleString("en-US")} to my app?`,
      answer:
        `Not if you import it from its own path, such as ${REACT_NATIVE_PACKAGE}/icons/check. That adds under ` +
        `a kilobyte. An import from the package root keeps every stroke icon, about ${metroRootSize(icons)}, ` +
        `unless your Expo build strips unused ones.`,
    },
    {
      question: `What does VoiceOver or TalkBack read?`,
      answer:
        `Nothing by default, since an icon beside a label would be read twice. For an icon that stands ` +
        `alone, pass aria-hidden={false} and an aria-label.`,
    },
    {
      question: `Can I share code with a web app?`,
      answer:
        `Yes. The names and entry points match ${REACT_PACKAGE}, so a shared component changes the package ` +
        `name and takes its colour from a prop instead of a class.`,
    },
  ]
}

/** `/cli`'s questions. Run against the CLI itself, not only its README. */
export function cliFaq(icons: number): FaqEntry[] {
  return [
    {
      question: `Do I have to install it?`,
      answer:
        `No. npx runs it without adding anything to your project. It needs Node 20.9 or newer, and all ` +
        `${icons.toLocaleString("en-US")} icons are inside the package, so it makes no network requests of its own.`,
    },
    {
      question: `Where do the files go?`,
      answer:
        `Into ./icons, or wherever --out points. Each icon is one plain SVG file that uses currentColor, so ` +
        `it takes the colour of the text around it.`,
    },
    {
      question: `What if I get a name wrong?`,
      answer:
        `Nothing is written. The CLI checks every name first and suggests the closest ones, so bel answers ` +
        `with bell.`,
    },
    {
      question: `How is it different from the shadcn command?`,
      answer:
        `This one writes SVG files, for any framework. The shadcn registry writes a React component into ` +
        `your project instead.`,
    },
  ]
}

/**
 * A category page's questions. The same four on every shelf, because they are
 * about the set and somebody landing on "weather icons" has seen no other page;
 * what is particular to the shelf is in its table.
 */
export function categoryFaq(
  /** "AI", "food and drink". */
  phrase: string,
  count: number
): FaqEntry[] {
  return [
    {
      question: `Are the ${phrase} icons free for commercial work?`,
      answer:
        `Yes. ${count === 2 ? "Both" : `All ${count.toLocaleString("en-US")}`} come under the ${SET_LICENSE_NAME}, which covers commercial and ` +
        `client work, and an app that uses the icons does not have to credit them.`,
    },
    {
      question: `Can I use them without React?`,
      answer:
        `Yes. Open an icon to copy or download its SVG, which works in any project. The command line tool ` +
        `copies SVG files for you, and Vue and Svelte get the whole set through Iconify.`,
    },
    {
      question: `Which style should I use?`,
      answer:
        `Stroke is the safe choice for menus, buttons and forms. Fill marks what is selected or switched ` +
        `on. Two-tone and duotone suit larger sizes, such as a feature list or an empty screen. Every icon ` +
        `has the same name in all four, so you can change your mind later.`,
    },
    {
      question: `Can I change the size and colour?`,
      answer:
        `Yes. An icon takes the colour of the text around it and stays sharp at any size. The line is 2 ` +
        `units thick on a 24 unit square, and you can make it thinner or thicker.`,
    },
  ]
}
