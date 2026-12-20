import { AGENT_CLIENTS, MCP_TOOLS } from "@/lib/agent-setup"
import {
  CATEGORY_PAGES,
  categoryHref,
  categoryIcons,
} from "@/lib/icon-categories"
import {
  CLI_PACKAGE,
  ICONIFY_PREFIX,
  installIcon,
  installSet,
  MCP_PACKAGE,
  REACT_NATIVE_PACKAGE,
  REACT_PACKAGE,
} from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"
import { absoluteUrl } from "@/lib/seo"
import {
  LEGAL,
  SET_FIGMA_URL,
  SET_LICENSE,
  SET_REPO_URL,
  SET_TITLE,
} from "@/lib/site-chrome"
import { STYLE_PAGES, styleHref } from "@/lib/style-pages"

/**
 * `/llms.txt`: the site in one plain file, for an agent that reads the web
 * rather than speaking MCP. The format is the one at llmstxt.org: a title, a
 * quoted summary, then headed lists of links.
 *
 * It leads with how a name is built and the addresses a drawing is served
 * from, because those are what an agent gets wrong: it invents `trash`, or
 * scrapes an icon page for markup that is a file at `/svg/`.
 *
 * Everything that can change is read from where the site reads it, so a
 * release moves the count and a new shelf adds a line with no edit here.
 * Built once: nothing in it depends on the request.
 */
export const dynamic = "force-static"

const link = (name: string, path: string, about: string) =>
  `- [${name}](${path.startsWith("http") ? path : absoluteUrl(path)}): ${about}`

export async function GET() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const claude = AGENT_CLIENTS[0]!

  const text = `# ${SET_TITLE}

> ${count} free icons on a 24×24 grid with a 2px line, built for shadcn/ui. Every icon comes in four styles (stroke, two-tone, duotone, fill) and two corner treatments (rounded, sharp) under one name. ${SET_LICENSE} licensed, no attribution required.

Icon names are kebab-case and start with the base drawing: \`mail-check\`, not \`check-mail\`. A container leads the name: \`circle-check\`, \`square-plus\`. Some common words are not names: the trash icon is \`bin\`. Look a name up before using it.

## Get one icon

Replace \`<name>\` with the icon's name and \`<style>\` with \`stroke\`, \`two-tone\`, \`duotone\` or \`fill\`.

- SVG file: ${absoluteUrl("/svg")}/<style>/<name>.svg
- SVG file, sharp corners: ${absoluteUrl("/svg/sharp")}/<style>/<name>.svg
- The icon's page, with its other names and related icons: ${absoluteUrl("/icons")}/<name>
- Copy it into a project from a terminal: \`${installIcon("npm", "bell", "duotone")}\`
- Add it as a component with the shadcn CLI: \`npx shadcn add @keyline/bell\`
- Search the names from a terminal: \`npx ${CLI_PACKAGE} search trash\`
- Every name, one to a line: \`npx ${CLI_PACKAGE} list\`

The SVG files are drawn in near black. Copied from an icon's page, or taken from the packages, an icon uses \`currentColor\` and follows the text colour.

## React

- Install: \`${installSet("npm")}\`
- Import: \`import { Bell } from "${REACT_PACKAGE}"\`
- Another style: \`"${REACT_PACKAGE}/duotone"\`, \`"${REACT_PACKAGE}/sharp"\`, \`"${REACT_PACKAGE}/sharp/duotone"\`
- Props: \`size\` (24), \`strokeWidth\` (2), \`className\` and any other svg prop. There is no provider.
- In a shadcn/ui project, \`"${REACT_PACKAGE}/shadcn"\` exports the names shadcn/ui's own components import.

## MCP server

- Claude Code: \`${claude.code}\`
- Other clients: command \`npx\`, arguments \`-y ${MCP_PACKAGE}\`, over stdio. No API key.
${MCP_TOOLS.map((tool) => `- \`${tool.name}\`: ${tool.does}`).join("\n")}

## Guides

${link("Install guide", "/install", "SVG, React, shadcn/ui, React Native, Vue, Svelte and moving from lucide")}
${link("React icons", "/react-icons", "the React package, its props and what reaches the browser")}
${link("React Native icons", "/react-native-icons", "the React Native and Expo package")}
${link("MCP server", "/mcp", "setup for Claude Code, Codex, Cursor and other clients")}
${link("Command line tool", "/cli", "search the set and write SVG files from a terminal")}
${link("Compare icon sets", "/compare", "Keyline beside Lucide, Hugeicons, Font Awesome, Phosphor, Tabler Icons and Heroicons: free styles, licences, counts")}
${link("Icons in Next.js", "/blog/nextjs-icons", "what an icon costs in Server and Client Components, measured")}
${link("Browse every icon", "/icons", "search and filter the whole set")}

## Packages

${link(REACT_PACKAGE, `https://www.npmjs.com/package/${REACT_PACKAGE}`, "React components")}
${link(REACT_NATIVE_PACKAGE, `https://www.npmjs.com/package/${REACT_NATIVE_PACKAGE}`, "React Native components, through react-native-svg")}
${link(CLI_PACKAGE, `https://www.npmjs.com/package/${CLI_PACKAGE}`, "search the set and copy SVG files from a terminal")}
${link(MCP_PACKAGE, `https://www.npmjs.com/package/${MCP_PACKAGE}`, "the MCP server")}
${link("Iconify", `https://icon-sets.iconify.design/${ICONIFY_PREFIX}/`, `the set as \`${ICONIFY_PREFIX}\`, for Vue, Svelte and plain HTML`)}
${link("Source", SET_REPO_URL, "every SVG, on GitHub")}
${link("Figma file", SET_FIGMA_URL, "the set as Figma components")}

## Styles

${STYLE_PAGES.map((page) => link(page.heading, styleHref(page), `what the style is and how to import it`)).join("\n")}

## Categories

Each page lists every icon of its kind by name.

${CATEGORY_PAGES.map((page) => link(page.label, categoryHref(page), `${categoryIcons(page, icons).length.toLocaleString("en-US")} icons`)).join("\n")}

## Licence

${link(`${SET_LICENSE} licence`, LEGAL.license, "free in commercial and client work, no attribution required")}
`

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
