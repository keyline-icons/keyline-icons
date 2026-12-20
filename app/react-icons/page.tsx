import Link from "next/link"

import { ReactLogo } from "@/components/brand-logos"
import { CodeBlock } from "@/components/code-block"
import { CommandBlock } from "@/components/command-block"
import { CompareLine } from "@/components/compare-page"
import { FaqSection } from "@/components/faq"
import { IconPlayground } from "@/components/icon-playground"
import { JsonLd } from "@/components/json-ld"
import {
  OtherWays,
  PackageHero,
  PackageSection,
  SpecRows,
} from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import { reactFaq } from "@/lib/faq"
import { PLAYGROUND_ICON_NAMES } from "@/lib/home"
import { importPath, installSet } from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"

/**
 * The set as a React package: what it exports, what the props are, what
 * reaches the browser.
 *
 * `/install` is the how-to for every framework, opened by someone who has
 * already chosen. This is the page before that, for someone looking for React
 * icons, so it leads with the drawings and the package's own facts and hands
 * the steps to `/install`. The two must stay different: if this grows a
 * shadcn/ui or a Vue section, it has become the other page.
 */
export async function generateMetadata() {
  const count = (await loadIcons()).length.toLocaleString("en-US")

  return pageMetadata({
    path: "/react-icons",
    // Word for word the `h1`.
    title: `${count} free React icons in four styles`,
    description:
      `React icon components in stroke, two-tone, duotone and fill, rounded or sharp. ` +
      `Typed, tree-shakeable, works in Server Components. ${SET_LICENSE} licensed.`,
  })
}

const PROPS = [
  {
    name: "size",
    does: "Width and height together. 24 when you leave it out.",
  },
  {
    name: "strokeWidth",
    does: "The line's thickness. Every icon is drawn at 2.",
  },
  {
    name: "className",
    does: "Tailwind's size-4 and text-red-500 work as on any element.",
  },
  {
    name: "any svg prop",
    does: "onClick, style, aria-label and the rest are passed to the svg.",
  },
] as const

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = reactFaq(icons.length)
  const samples = PLAYGROUND_ICON_NAMES.flatMap((name) => {
    const icon = icons.find((entry) => entry.name === name)
    return icon ? [{ name: icon.name, art: icon.art, sharp: icon.sharp }] : []
  })

  return (
    <>
      <JsonLd data={pageJsonLd(await generateMetadata())} />
      <JsonLd data={faqJsonLd({ faq, path: "/react-icons" })} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<ReactLogo />}
          title={`${count} free React icons`}
          tail="in four styles"
          lead="One package, one component per icon. The four styles share the same names, so a new look is a new import path."
        >
          <div className="w-full max-w-sm text-left">
            <CommandBlock label="the install command" target="react-icons">
              {installSet("npm")}
            </CommandBlock>
          </div>
        </PackageHero>

        <div className="px-6">
          <IconPlayground
            icons={samples}
            total={icons.length}
            platform="react"
          />
        </div>

        <PackageSection title="Props" lead="The same four on every icon.">
          <SpecRows rows={PROPS} />
        </PackageSection>

        {/*
          The two figures are from the test app in `/blog/nextjs-icons`, built
          17 Dec 2026 with Next 16.3.6 and Turbopack. They are that post's
          numbers, linked to it, so a re-measure there changes here.
        */}
        <PackageSection
          title="What reaches the browser"
          lead="Measured in a production build of a Next.js app, one icon at a time."
        >
          <dl className="grid grid-cols-2 gap-2 text-center">
            {[
              { figure: "0 bytes", where: "in a Server Component" },
              { figure: "698 bytes", where: "in a Client Component" },
            ].map((entry) => (
              <div
                key={entry.where}
                className="flex flex-col-reverse gap-1 rounded-lg bg-muted px-4 py-6"
              >
                <dt className="text-sm text-muted-foreground">{entry.where}</dt>
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {entry.figure}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 mb-3 text-base leading-relaxed text-muted-foreground">
            A dev server keeps unused icons, so in a Client Component import
            each one from its own path and reloads stay quick. The{" "}
            <Link
              href="/blog/nextjs-icons"
              className="underline underline-offset-2 hover:text-foreground"
            >
              guide to icons in Next.js
            </Link>{" "}
            has the test app.
          </p>
          <CodeBlock>
            {`import { Camera } from "${importPath("stroke")}/icons/camera"\n` +
              `import { Camera } from "${importPath("duotone")}/icons/camera"`}
          </CodeBlock>
          <div className="mt-6 flex justify-center gap-2">
            <Button
              size="lg"
              render={<Link href="/install" />}
              nativeButton={false}
            >
              Install guide
            </Button>
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/icons" />}
              nativeButton={false}
            >
              Browse all {count} icons
            </Button>
          </div>
        </PackageSection>

        <FaqSection items={faq} className="px-6 pt-16 lg:px-8 lg:pt-20">
          <CompareLine />
        </FaqSection>

        <OtherWays current="/react-icons" />
      </main>

      <SiteFooter />
    </>
  )
}
