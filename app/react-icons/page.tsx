import Link from "next/link"

import { CommandBlock } from "@/components/command-block"
import { CodeBlock } from "@/components/code-block"
import { CORNERS } from "@/components/glyph"
import { Faq } from "@/components/faq"
import { ArrowRight } from "@/components/icons"
import { ICON_LINK_GRID, IconLink } from "@/components/icon-link"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import { reactFaq } from "@/lib/faq"
import { REACT_PAGE_ICON_NAMES } from "@/lib/home"
import { componentName, importPath, installSet } from "@/lib/icon-code"
import { iconHref, iconSvgHref, stylesOf } from "@/lib/icon-pages"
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
    // The search first, then what sets these apart. Word for word the `h1`.
    title: `${count} free React icons in four styles`,
    description:
      `React icon components in stroke, two-tone, duotone and fill, rounded or sharp. ` +
      `Typed, tree-shakeable, works in Server Components. ${SET_LICENSE} licensed.`,
  })
}

/** One drawing in every style, and the one every example imports: its lens and
    body are what make the four look different. See `/styles/duotone`. */
const SPECIMEN = "camera"

const PROPS = [
  {
    name: "size",
    type: "number or string",
    does: "Width and height together. 24 when you leave it out.",
  },
  {
    name: "strokeWidth",
    type: "number",
    does: "The line's thickness. Every icon is drawn at 2.",
  },
  {
    name: "className",
    type: "string",
    does: "Tailwind's size-4 and text-red-500 work as on any element.",
  },
  {
    name: "any svg prop",
    type: "SVGProps",
    does: "onClick, style, aria-label and the rest are passed to the svg.",
  },
] as const

const SECTION = "mt-16 border-t pt-12"
const HEADING = "text-xl font-semibold tracking-tight"
const LEAD = "mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground"
const LINK = "underline underline-offset-2 hover:text-foreground"

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = reactFaq(icons.length)
  const samples = REACT_PAGE_ICON_NAMES.flatMap(
    (name) => icons.find((icon) => icon.name === name) ?? []
  )
  const specimen = icons.find((icon) => icon.name === SPECIMEN) ?? icons[0]!
  const example = componentName(specimen.name)

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata(), {
          type: "CollectionPage",
          items: samples.map((icon) => ({
            name: icon.name,
            path: iconHref(icon.name),
          })),
        })}
      />
      <JsonLd data={faqJsonLd({ faq, path: "/react-icons" })} />
      <SiteNav />

      <main className="mx-auto w-full max-w-360 px-6 pb-16 lg:px-8">
        <header className="flex max-w-3xl flex-col gap-3 pt-10 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {count} free React icons in four styles
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            One package, one component per icon. Stroke, two-tone, duotone and
            fill share the same names, so changing the look is a change to the
            import path.
          </p>
          <div className="mt-3">
            <CommandBlock label="the install command" target="react-icons">
              {installSet("npm")}
            </CommandBlock>
          </div>
          <div className="flex flex-wrap gap-2 pt-3">
            <Button render={<Link href="/icons" />} nativeButton={false}>
              Browse all {count} icons
            </Button>
            <Button
              variant="outline"
              render={<Link href="/install" />}
              nativeButton={false}
            >
              Install guide
            </Button>
          </div>
        </header>

        <div className={ICON_LINK_GRID}>
          {samples.map((icon) => (
            <IconLink key={icon.name} icon={icon} />
          ))}
        </div>

        <section className={SECTION}>
          <h2 className={HEADING}>Use an icon</h2>
          <p className={LEAD}>
            Import it by name and render it. A component is named after its
            icon, so <code>circle-check</code> is <code>CircleCheck</code>.{" "}
            <code>CircleCheckIcon</code> is the same component, for projects
            that write it the longer way.
          </p>
          <div className="mt-6 max-w-3xl">
            <CodeBlock>
              {`import { ${example} } from "${importPath("stroke")}"\n\n` +
                `<${example} />\n` +
                `<${example} size={16} />\n` +
                `<${example} strokeWidth={1.5} />\n` +
                `<${example} className="size-5 text-muted-foreground" />`}
            </CodeBlock>
          </div>
          <dl className="mt-6 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {PROPS.map((prop) => (
              <div
                key={prop.name}
                className="flex flex-col gap-1 rounded-lg bg-muted p-4"
              >
                <dt className="flex flex-col gap-0.5">
                  <span className="font-mono text-sm">{prop.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {prop.type}
                  </span>
                </dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {prop.does}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>Pick the style in the import</h2>
          <p className={LEAD}>
            Every icon is in all four styles, with rounded or sharp corners. The
            component is called the same thing in each.
          </p>
          <ul className="mt-6 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
            {stylesOf(specimen).map((style) => (
              <li
                key={style}
                className="flex flex-col items-center gap-3 rounded-lg bg-muted px-2 py-6"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={iconSvgHref(specimen.name, style)}
                  alt={`${specimen.name} icon, ${style} style`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="size-12 dark:invert"
                />
                <span className="text-sm text-muted-foreground">{style}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl">
            <CodeBlock>
              {CORNERS.map((corners) =>
                stylesOf(specimen)
                  .map(
                    (style) =>
                      `import { ${example} } from "${importPath(style, corners)}"`
                  )
                  .join("\n")
              ).join("\n\n")}
            </CodeBlock>
          </div>
        </section>

        {/*
          The three figures are from the test app in `/blog/nextjs-icons`,
          built 17 Dec 2026 with Next 16.3.6 and Turbopack. They are that
          post's numbers, linked to it, so a re-measure there changes here.
        */}
        <section className={SECTION}>
          <h2 className={HEADING}>What reaches the browser</h2>
          <p className={LEAD}>
            In a Next.js Server Component, nothing but the drawing: one icon
            added 0 bytes of JavaScript to a production build. The same icon in
            a Client Component added 698 bytes. The{" "}
            <Link href="/blog/nextjs-icons" className={LINK}>
              guide to icons in Next.js
            </Link>{" "}
            has the test app and how other packages compare.
          </p>
          <p className={LEAD}>
            A dev server doesn&apos;t drop unused icons, so in a Client
            Component import each one from its own path and reloads stay quick.
          </p>
          <div className="mt-6 max-w-3xl">
            <CodeBlock>
              {`import { ${example} } from "${importPath("stroke")}/icons/${specimen.name}"\n` +
                `import { ${example} } from "${importPath("duotone")}/icons/${specimen.name}"`}
            </CodeBlock>
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>FAQ</h2>
          <Faq items={faq} className="mt-8" />
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>More ways to use the set</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              { href: "/install#registry", label: "Own the files with shadcn" },
              { href: "/install#react-native", label: "React Native and Expo" },
              { href: "/install#frameworks", label: "Vue and Svelte" },
              { href: "/install#lucide", label: "Switch from lucide" },
              { href: "/mcp", label: "Set up a coding agent" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-md bg-muted px-2.5 py-1 text-sm transition-colors hover:bg-muted-hover"
                >
                  {link.label}
                  <ArrowRight className="size-3.5 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
