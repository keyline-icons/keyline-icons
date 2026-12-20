import { BrowseAll } from "@/components/browse-all"
import { CodeTabs } from "@/components/code-tabs"
import { Faq } from "@/components/faq"
import { Terminal } from "@/components/icons"
import { JsonLd } from "@/components/json-ld"
import {
  OtherWays,
  PackageHero,
  PackageSection,
  SpecRows,
} from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { cliFaq } from "@/lib/faq"
import { CLI_PACKAGE } from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"

/**
 * The command line tool. What every tab prints was copied from a run of
 * `packages/cli` on 20 Dec 2026, with the project path shortened to the one
 * that was asked for.
 */
export async function generateMetadata() {
  const count = (await loadIcons()).length.toLocaleString("en-US")

  return pageMetadata({
    path: "/cli",
    // Word for word the `h1`.
    title: "Icon CLI to add free SVGs from the terminal",
    description:
      `Search ${count} free icons and copy them into your project as SVG files. ` +
      `Runs with npx, so there is nothing to install. ${SET_LICENSE} licensed.`,
  })
}

const RUN = `npx ${CLI_PACKAGE}`

const COMMANDS = [
  {
    id: "search",
    label: "Search",
    note: "Finds icons by name, or by what people call them.",
    code: `${RUN} search trash`,
    output: "bin\nbin-2\nbin-x\nbin-off\n\n4 shown",
    target: "cli:search",
  },
  {
    id: "add",
    label: "Add",
    note: "Writes one SVG file per icon. A wrong name writes nothing.",
    code: `${RUN} add bell camera --style duotone --out src/icons`,
    output:
      "  wrote  src/icons/bell.svg\n  wrote  src/icons/camera.svg\n\n2 duotone icons to src/icons",
    target: "cli:add",
  },
  {
    id: "show",
    label: "Show",
    note: "Prints one drawing and nothing else, so it pipes into a file.",
    code: `${RUN} show check > check.svg`,
    target: "cli:show",
  },
  {
    id: "list",
    label: "List",
    note: "Every name, one to a line, ready for grep.",
    code: `${RUN} list | grep chart`,
    target: "cli:list",
  },
] as const

const OPTIONS = [
  {
    name: "--style",
    does: "stroke, two-tone, duotone or fill. Stroke when you leave it out.",
  },
  { name: "--corners", does: "regular or sharp. Regular is the rounded one." },
  { name: "--out", does: "The folder add writes to. ./icons by default." },
  { name: "--limit", does: "How many results search shows. 25 by default." },
] as const

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = cliFaq(icons.length)

  return (
    <>
      <JsonLd data={pageJsonLd(await generateMetadata())} />
      <JsonLd data={faqJsonLd({ faq, path: "/cli" })} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<Terminal />}
          title="Icon CLI"
          tail="to add free SVGs from the terminal"
          lead={`Search all ${count} icons and copy the ones you need into your project. Nothing to install, and the files are yours to keep.`}
        />

        <div className="px-6">
          <CodeTabs
            label="Command"
            tabs={[...COMMANDS]}
            footer={<BrowseAll total={icons.length} />}
          />
        </div>

        <PackageSection
          title="Options"
          lead="Each has a short form: -s, -c, -o and -l."
        >
          <SpecRows rows={OPTIONS} />
        </PackageSection>

        <PackageSection title="FAQ">
          <Faq items={faq} className="gap-y-8 md:grid-cols-1" />
        </PackageSection>

        <OtherWays current="/cli" />
      </main>

      <SiteFooter />
    </>
  )
}
