import type { FaqEntry } from "@/lib/faq"

/**
 * The other sets `/compare` reads beside this one.
 *
 * Every figure is off the set's own site, README or published package on
 * `COMPARED_ON`, never off a list of lists, and the page prints that date under
 * the table. Re-read all of them together and move the date with them: a page
 * with one fresh number and five old ones is worse than an old page.
 *
 * Keyline's count is a parameter, or `{count}` in a line of copy, because it
 * comes from `loadIcons()`: see `withCount`.
 * A rival's real strength is stated in `pickThem`, plainly. A comparison that
 * never sends a reader to the other set reads as an advert.
 */
export const COMPARED_ON = "20 December 2026"

/** The drawings the pages set side by side, by this set's names. */
export const COMPARED_ICON_NAMES = [
  "camera",
  "house",
  "bell",
  "calendar",
  "settings",
  "image",
] as const

export type Rival = {
  slug: string
  name: string
  site: string
  logo: string
  /** Under 44 characters: the site's name is added after it. */
  metaTitle: string
  description: string
  tail: string
  lead: string
  /** One line for the hub and the links between the pages. */
  summary: string
  /** Folders under `public/compare/<slug>/`, in the set's own words. */
  styles: readonly { folder: string; label: string; missing?: string[] }[]
  /** What the set draws and does not give away, where that is the case. */
  paid?: string
  facts: {
    icons: string
    styles: string
    corners: string
    coverage: string
    line: string
    react: string
    native: string
    licence: string
    released: string
    price: string
  }
  pickUs: readonly string[]
  pickThem: readonly string[]
  swapLead: string
  swap: string
  faq: (count: string) => FaqEntry[]
}

export const RIVALS: readonly Rival[] = [
  {
    slug: "lucide",
    name: "Lucide",
    site: "https://lucide.dev",
    logo: "/compare/logos/lucide.svg",
    metaTitle: "Keyline vs Lucide: free icons compared",
    description:
      "Same 24px grid and 2px line. Keyline adds two-tone, duotone and fill to every icon, with rounded or sharp corners, and keeps Lucide's names.",
    tail: "four styles or one",
    lead: "Both are free and drawn on the same grid with the same line. Keyline gives every icon three more styles and a sharp version. Lucide gives you one outline.",
    summary: "2,199 icons, one free style",
    styles: [{ folder: "outline", label: "Outline" }],
    facts: {
      icons: "2,199",
      styles: "Outline",
      corners: "One",
      coverage: "One style",
      line: "24px grid, 2px line",
      react: "lucide-react",
      native: "lucide-react-native",
      licence: "ISC, with some icons under MIT",
      released: "17 Dec 2026",
      price: "Free",
    },
    pickUs: [
      "You want a selected tab or button to switch to a filled drawing of the same icon.",
      "You want sharp corners, or a second tone, without adding another set.",
      "You are moving a shadcn/ui project and want to keep the names you import.",
    ],
    pickThem: [
      "One outline style is all the product needs.",
      "You want the most downloaded set: npm counted 151 million downloads of lucide-react last week.",
    ],
    swapLead:
      "Keyline keeps Lucide's names, so most files change one line. The bin is the rename you will meet first: Trash is Bin here.",
    swap: `// Before\nimport { Bell, House } from "lucide-react"\n\n// After\nimport { Bell, House } from "@keyline-icons/react"`,
    faq: (count) => [
      {
        question: "Does Lucide have filled icons?",
        answer: `Not as a style. Lucide's guide says fills are not officially supported, though colouring one in works for some icons. Keyline has a fill for all ${count}: a bell or a folder is drawn solid, and an icon with nothing to fill, like a plus, stays a line.`,
      },
      {
        question: "Can I use Keyline and Lucide together?",
        answer:
          "Yes. Both use a 24px grid and a 2px line, so they sit together on one screen while you move over a file at a time.",
      },
      {
        question: "Will my shadcn/ui components still work?",
        answer:
          "Yes. shadcn/ui sizes any SVG inside its buttons and menus, so a Keyline icon takes the same size in the same place.",
      },
      {
        question: "Are both free for commercial use?",
        answer:
          "Yes. Keyline is MIT and Lucide is ISC, with some of its icons under MIT. Both allow commercial use.",
      },
    ],
  },
  {
    slug: "hugeicons",
    name: "Hugeicons",
    site: "https://hugeicons.com",
    logo: "/compare/logos/hugeicons.svg",
    metaTitle: "Keyline vs Hugeicons: what is free in each",
    description:
      "Keyline's four styles and sharp corners are all free under MIT. Hugeicons gives away one style of 11, and the other ten need Pro, from $99 a year.",
    tail: "four free styles or one",
    lead: "Everything in Keyline is free: four styles, two corners, every icon. Hugeicons draws more icons, and gives away one of its 11 styles.",
    summary: "6,000+ free icons in 1 of 11 styles",
    styles: [{ folder: "stroke", label: "Stroke" }],
    paid: "Solid, duotone, twotone, bulk and every sharp style are in Hugeicons Pro, from $99 a year.",
    facts: {
      icons: "6,000+",
      styles: "Stroke, rounded",
      corners: "Rounded; sharp in Pro",
      coverage: "One free style",
      line: "24px grid, 1.5px line",
      react: "@hugeicons/react, with the icons in a second package",
      native: "@hugeicons/react-native",
      licence: "MIT for the free style, a Pro licence for the rest",
      released: "10 Dec 2026",
      price: "Free style $0, Pro from $99 a year",
    },
    pickUs: [
      "You need duotone, two-tone, filled or sharp icons and do not want a subscription for them.",
      "You want one licence for the whole set, with no seats to count.",
      "Your interface is drawn with a 2px line, as shadcn/ui's is.",
    ],
    pickThem: [
      "You need a very wide range of subjects in one thin outline.",
      "You are happy to pay for 66,000+ icons across 11 styles.",
    ],
    swapLead:
      "Hugeicons passes the drawing to a wrapper component. In Keyline each icon is the component, and the style is in the import.",
    swap: `// Before\nimport { HugeiconsIcon } from "@hugeicons/react"\nimport { Home01Icon } from "@hugeicons/core-free-icons"\n\n<HugeiconsIcon icon={Home01Icon} />\n\n// After\nimport { House } from "@keyline-icons/react"\n\n<House />`,
    faq: (count) => [
      {
        question: "Is Hugeicons free?",
        answer:
          "Partly. Its Stroke Rounded style is free under MIT, more than 6,000 icons. The other ten styles are in Hugeicons Pro, from $99 a year.",
      },
      {
        question: "Where can I get free duotone icons?",
        answer: `In Keyline. All ${count} icons come in duotone, along with stroke, two-tone and fill, under MIT.`,
      },
      {
        question: "Does Keyline have a paid version?",
        answer:
          "No. Every icon, style and corner is in the free set. The one paid service is drawing new icons to order for a company.",
      },
      {
        question: "Do the two sets look alike?",
        answer:
          "Both use a 24px grid. Hugeicons draws its free style with a 1.5px line and Keyline uses 2px, so Keyline looks bolder at the same size.",
      },
    ],
  },
  {
    slug: "font-awesome",
    name: "Font Awesome",
    site: "https://fontawesome.com",
    logo: "/compare/logos/font-awesome.svg",
    metaTitle: "Keyline vs Font Awesome: free duotone icons",
    description:
      "Duotone and sharp icons are free in Keyline and Pro only in Font Awesome. Compare what each gives away, the licences and the React packages.",
    tail: "duotone and sharp, free",
    lead: "Keyline's duotone and sharp icons are free. In Font Awesome both are Pro only, and the free set is 1,422 solid icons with an outline for 169 of them.",
    summary: "1,422 free solid icons, 169 outlined",
    styles: [
      { folder: "solid", label: "Solid" },
      { folder: "outline", label: "Regular", missing: ["settings"] },
    ],
    paid: "Light, thin, duotone and sharp are Pro only. Plans billed yearly start at $4 a month for its CDN, and $8 with npm and downloads.",
    facts: {
      icons: "1,422, plus 572 brand logos",
      styles: "Solid, and Regular for some",
      corners: "Rounded; sharp in Pro",
      coverage: "169 have a free outline",
      line: "Filled shapes of different widths",
      react: "@fortawesome/react-fontawesome, with the icons in other packages",
      native: "@fortawesome/react-native-fontawesome",
      licence: "CC BY 4.0 for the icons, MIT for the code",
      released: "15 Jul 2026",
      price: "Free set $0; Pro $4 a month for the CDN, $8 with npm",
    },
    pickUs: [
      "You want outline, duotone or sharp icons without a plan.",
      "You want an outline and a fill of every icon, not of some.",
      "You want the icons themselves under MIT, not only the code.",
    ],
    pickThem: [
      "You need brand logos: 572 of them are in the free set, and Keyline has none.",
      "Your project already loads Font Awesome as a web font.",
    ],
    swapLead:
      "Font Awesome's free icons are mostly solid, so Keyline's fill is the closest match. Change the import to stroke, two-tone or duotone to see the others.",
    swap: `// Before\nimport { FontAwesomeIcon } from "@fortawesome/react-fontawesome"\nimport { faHouse } from "@fortawesome/free-solid-svg-icons"\n\n<FontAwesomeIcon icon={faHouse} />\n\n// After\nimport { House } from "@keyline-icons/react/fill"\n\n<House />`,
    faq: (count) => [
      {
        question: "Are Font Awesome's duotone icons free?",
        answer: `No. Font Awesome lists every duotone style as Pro only. All ${count} Keyline icons have a free duotone version.`,
      },
      {
        question: "Do I have to credit Font Awesome or Keyline?",
        answer:
          "Not on the page, for either. Font Awesome's free icons are under CC BY 4.0, and its files carry the credit in a comment it asks you to leave in. Keyline is MIT: keep the licence text with copies of the files.",
      },
      {
        question: "Does Keyline have an icon font?",
        answer:
          "No. Keyline ships SVG files and components for React and React Native, so only the icons a page uses reach the browser.",
      },
      {
        question: "Does Keyline have brand logos?",
        answer:
          "No. Keyline draws interface icons. For logos, use each company's own files or Font Awesome's brands.",
      },
    ],
  },
  {
    slug: "phosphor",
    name: "Phosphor",
    site: "https://phosphoricons.com",
    logo: "/compare/logos/phosphor.svg",
    metaTitle: "Keyline vs Phosphor: styles and weights",
    description:
      "Phosphor has six weights of 1,512 icons. Keyline has four styles of {count}, each with rounded and sharp corners. Both are free under MIT.",
    tail: "styles or weights",
    lead: "Both are free, and both draw every icon in every style. Keyline has more icons and a sharp version of each. Phosphor has thinner and bolder weights.",
    summary: "1,512 icons in six weights",
    styles: [
      { folder: "thin", label: "Thin" },
      { folder: "light", label: "Light" },
      { folder: "regular", label: "Regular" },
      { folder: "bold", label: "Bold" },
      { folder: "duotone", label: "Duotone" },
      { folder: "fill", label: "Fill" },
    ],
    facts: {
      icons: "1,512",
      styles: "Thin, light, regular, bold, fill, duotone",
      corners: "One",
      coverage: "Yes, all six weights",
      line: "256px grid, 1.5px line at 24px in Regular",
      react: "@phosphor-icons/react",
      native: "phosphor-react-native",
      licence: "MIT",
      released: "22 May 2025 (React)",
      price: "Free",
    },
    pickUs: [
      "You want more subjects: there are almost twice as many icons.",
      "You want sharp corners, or a two-tone style that keeps its outline.",
      "You use shadcn/ui and want the same grid and line as its default icons.",
    ],
    pickThem: [
      "You want thin or light icons drawn at that weight.",
      "You like setting the weight with one prop instead of an import.",
    ],
    swapLead:
      "Phosphor picks a weight with a prop. Keyline picks a style in the import, so a page only loads the styles it uses.",
    swap: `// Before\nimport { HouseIcon } from "@phosphor-icons/react"\n\n<HouseIcon weight="duotone" />\n\n// After\nimport { House } from "@keyline-icons/react/duotone"\n\n<House />`,
    faq: (count) => [
      {
        question: "Which set has more icons?",
        answer: `Keyline, with ${count} against Phosphor's 1,512. Both draw every icon in every one of their styles.`,
      },
      {
        question: "How do the duotone styles differ?",
        answer:
          "Phosphor keeps the outline and lays a pale tint inside it, which is what Keyline calls two-tone. Keyline's duotone drops the outline: the body is grey and the detail is black.",
      },
      {
        question: "Can I make Keyline icons thinner?",
        answer:
          "Yes, in the stroke style. Set strokeWidth to 1.5 or 1 on the component, or drag the slider on any icon's page before copying.",
      },
      {
        question: "Are both free?",
        answer: "Yes. Both are under MIT, and every style of both is free.",
      },
    ],
  },
  {
    slug: "tabler",
    name: "Tabler Icons",
    site: "https://tabler.io/icons",
    logo: "/compare/logos/tabler.svg",
    metaTitle: "Keyline vs Tabler: filled icons compared",
    description:
      "Tabler is the larger set. Keyline draws a fill, a two-tone and a duotone for every icon, where Tabler has 1,373 filled icons beside 5,636 outlines.",
    tail: "every icon filled, or some",
    lead: "Both are free, on a 24px grid with a 2px line. Every Keyline icon has a fill, a two-tone and a duotone. Tabler has more outlines, and fills for some of them.",
    summary: "5,636 outlines, 1,373 filled",
    styles: [
      { folder: "outline", label: "Outline" },
      { folder: "filled", label: "Filled" },
    ],
    facts: {
      icons: "5,636 outlines and 1,373 filled",
      styles: "Outline, and filled for some",
      corners: "One",
      coverage: "1,373 have a filled version",
      line: "24px grid, 2px line",
      react: "@tabler/icons-react",
      native: "@tabler/icons-react-native",
      licence: "MIT",
      released: "18 Dec 2026",
      price: "Free",
    },
    pickUs: [
      "You want any icon you pick to have a filled version, with no checking first.",
      "You want duotone, two-tone or sharp corners, which Tabler does not draw.",
      "You want Lucide's names in a shadcn/ui project.",
    ],
    pickThem: [
      "You need the widest range of outlines: Tabler has twice as many.",
      "You need brand logos in the same line style.",
    ],
    swapLead:
      "Tabler starts every name with Icon and ends the filled ones with Filled. Keyline uses one name, and the import says which style.",
    swap: `// Before\nimport { IconHome, IconHomeFilled } from "@tabler/icons-react"\n\n// After\nimport { House } from "@keyline-icons/react"\nimport { House as HouseFill } from "@keyline-icons/react/fill"`,
    faq: (count) => [
      {
        question: "Does every Tabler icon have a filled version?",
        answer: `No. Tabler lists 5,636 outlines and 1,373 filled icons. All ${count} Keyline icons have a fill.`,
      },
      {
        question: "Does Tabler have duotone icons?",
        answer:
          "No. Tabler ships outline and filled. Keyline has both of those, plus two-tone and duotone.",
      },
      {
        question: "Do the two sets match in size?",
        answer:
          "Yes. Both are drawn on a 24px grid with a 2px line, so a layout keeps its spacing when you swap one for the other.",
      },
      {
        question: "Are both free for commercial use?",
        answer: "Yes. Both are under MIT.",
      },
    ],
  },
  {
    slug: "heroicons",
    name: "Heroicons",
    site: "https://heroicons.com",
    logo: "/compare/logos/heroicons.svg",
    metaTitle: "Keyline vs Heroicons: sizes and styles",
    description:
      "Heroicons has 316 icons in outline and solid. Keyline has {count}, each in four styles with rounded or sharp corners. Both are free under MIT.",
    tail: "{count} icons or 316",
    lead: "Both are free. Keyline covers far more subjects, in four styles and two corners. Heroicons is small, and draws its solid icons again for 20px and 16px.",
    summary: "316 icons, outline and solid",
    styles: [
      { folder: "outline", label: "Outline" },
      { folder: "solid", label: "Solid" },
    ],
    facts: {
      icons: "316",
      styles: "Outline, and solid at three sizes",
      corners: "One",
      coverage: "Yes, outline and solid",
      line: "24px grid, 1.5px line",
      react: "@heroicons/react",
      native: "No official package",
      licence: "MIT",
      released: "18 Nov 2024",
      price: "Free",
    },
    pickUs: [
      "You have already hit an icon Heroicons does not have.",
      "You want duotone, two-tone or sharp corners.",
      "You need the same icons in a React Native app.",
    ],
    pickThem: [
      "A few hundred everyday icons cover the whole product.",
      "Most of your icons sit at 16px or 20px, where its Micro and Mini sets are drawn for the size.",
    ],
    swapLead:
      "Heroicons puts the size and the style in the import. Keyline puts only the style there, and size is a prop or a class.",
    swap: `// Before\nimport { HomeIcon } from "@heroicons/react/24/solid"\n\n// After\nimport { House } from "@keyline-icons/react/fill"`,
    faq: (count) => [
      {
        question: "Which set has more icons?",
        answer: `Keyline has ${count} and Heroicons has 316.`,
      },
      {
        question: "Does Heroicons have duotone icons?",
        answer:
          "No. It ships outline and solid. Keyline has both of those, plus two-tone and duotone.",
      },
      {
        question: "Does Keyline work with Tailwind CSS?",
        answer:
          "Yes. Every icon takes its colour from the text around it, so text-blue-600 colours it and size-5 sizes it.",
      },
      {
        question: "Do the two sets look alike?",
        answer:
          "Both use a 24px grid. Heroicons draws a 1.5px line and Keyline uses 2px, so Keyline looks bolder at the same size. Set strokeWidth to 1.5 to bring the stroke style closer.",
      },
    ],
  },
]

export const compareHref = (rival: Rival) => `/compare/keyline-vs-${rival.slug}`

export const findRival = (param: string) =>
  RIVALS.find((rival) => `keyline-vs-${rival.slug}` === param)

/** Puts this set's count into a line of copy that names it. */
export const withCount = (text: string, count: string) =>
  text.replaceAll("{count}", count)
