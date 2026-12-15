import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CodeBlock } from "@/components/code-block"
import { ArrowRight } from "@/components/icons"
import { ICON_LINK_GRID, IconLink } from "@/components/icon-link"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { STYLE_BLURBS } from "@/lib/home"
import {
  CATEGORY_PAGES,
  categoryHref,
  categoryIcons,
  categorySamples,
} from "@/lib/icon-categories"
import { componentName, importPath, installSet } from "@/lib/icon-code"
import { iconHref, iconSvgHref, stylesOf } from "@/lib/icon-pages"
import { loadIcons, type Icon } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"
import {
  STYLE_PAGES,
  styleBySlug,
  styleDescription,
  styleHref,
  stylePageOf,
  type StylePage,
} from "@/lib/style-pages"
import { cn } from "@/lib/utils"

/**
 * One style at its own address: what it is, a few drawings from every shelf
 * drawn in it, how it differs from its neighbour, and the import that brings
 * it into a project. See `lib/style-pages.ts` for why the site has these.
 *
 * A sample rather than the whole set. Every drawing in the style as a tile is
 * well past the page weight the site allows itself, and the whole set in the
 * style already has an address: the grid with `?style=` seeded, which the
 * page's button opens. What this page adds is the part the grid cannot be:
 * an indexable page about the style, whose pictures are files image search
 * can read.
 *
 * Built ahead and closed, like the category pages: a made-up slug is a 404.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return STYLE_PAGES.map((page) => ({ slug: page.slug }))
}

/**
 * How many drawings each shelf lends the grid: enough that every subject in
 * the set shows up in the style, few enough that the page stays a page.
 */
const PER_SHELF = 4

/**
 * The one drawing shown in all four styles, and the one the React example
 * imports. Picked because two-tone and duotone both show their grey on it: a
 * grey body under a black lens, and a plate under the outline. The grid
 * dock's `star` was the first choice and the wrong one: with no detail
 * inside it, its duotone is its outline, and the row read stroke, two-tone,
 * stroke again, fill.
 */
const SPECIMEN = "camera"

type Props = { params: Promise<{ slug: string }> }

async function find(slug: string) {
  const page = styleBySlug(slug)
  if (!page) return undefined
  const all = await loadIcons()
  return { page, all, drawn: all.filter((icon) => icon.art[page.style]) }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find((await params).slug)
  if (!found) return {}
  const { page, drawn } = found

  return pageMetadata({
    path: styleHref(page),
    // The query first, as the category pages put it, then who it is for: the
    // searches that find this set are developers' and designers'. The
    // template adds the set's name.
    title: `${drawn.length.toLocaleString("en-US")} free ${page.phrase} icons for React and Figma`,
    description: styleDescription(page, drawn.length),
  })
}

/** A style's name, linked unless it is the page being read. */
function StyleName({ page, current }: { page: StylePage; current: StylePage }) {
  const name = page.heading.replace(/ icons$/, "")
  return page.slug === current.slug ? (
    <span className="text-foreground">{name}</span>
  ) : (
    <Link
      href={styleHref(page)}
      className="text-foreground underline underline-offset-2"
    >
      {name}
    </Link>
  )
}

export default async function Page({ params }: Props) {
  const found = await find((await params).slug)
  if (!found || found.drawn.length === 0) notFound()
  const { page, all, drawn } = found

  /*
    Sampled only from drawings where the style shows. A drawing with no inner
    detail keeps its plain outline in duotone, since a lone grey shape reads
    as disabled, and an open one has no plate to lay in two-tone: 288 duotone
    and 213 two-tone files were the stroke file byte for byte on 15 Dec 2026.
    The first sample row was `shield`, `badge` and `heart`, three outlines on
    a page about a style that has none. The grey is what sets a style apart,
    and it is always an opacity, so that is what is looked for.
  */
  const showing = drawn.filter((icon) =>
    /opacity=/.test(icon.art[page.style]!.body)
  )
  const samples = CATEGORY_PAGES.flatMap((shelf) =>
    categorySamples(categoryIcons(shelf, showing), PER_SHELF)
  )
  const shelves = CATEGORY_PAGES.map((shelf) => ({
    ...shelf,
    count: categoryIcons(shelf, drawn).length,
  })).filter((shelf) => shelf.count > 0)

  const twoTone = stylePageOf("two-tone")!
  const duotone = stylePageOf("duotone")!
  const specimen: Icon | undefined =
    all.find((icon) => icon.name === SPECIMEN) ?? samples[0]
  const example = componentName(specimen?.name ?? SPECIMEN)

  const count = drawn.length.toLocaleString("en-US")
  // A seed, not an address: the grid reads it into its filter and keeps
  // `/icons` as its canonical. See `app/icons/page.tsx`.
  const browse = `/icons?style=${page.style}`

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata({ params }), {
          type: "CollectionPage",
          trail: [{ name: "Icons", path: "/icons" }],
          items: samples.map((icon) => ({
            name: icon.name,
            path: iconHref(icon.name),
          })),
        })}
      />
      <SiteNav />

      {/* The icon page's container, exactly: same box as the bar and grid. */}
      <main className="mx-auto w-full max-w-360 px-6 pb-16 lg:px-8">
        <Breadcrumb className="pt-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/icons" />}>
                Icons
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{page.heading}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="flex max-w-3xl flex-col gap-3 pt-5 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {page.heading}
          </h1>
          {/* The style's own sentence, the one its card on the landing page
              prints under the same name. */}
          <p className="text-lg leading-relaxed text-muted-foreground">
            {STYLE_BLURBS[page.style]}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            {drawn.length === all.length
              ? `All ${count} icons in the set come`
              : `${count} of the ${all.length.toLocaleString("en-US")} icons come`}{" "}
            in {page.phrase}, rounded or sharp, free under the {SET_LICENSE}{" "}
            licence. A few from every category are below, each one a link to its
            SVG, its JSX and the command that installs it.
          </p>
          <div className="pt-3">
            <Button render={<Link href={browse} />} nativeButton={false}>
              Browse all {count} in {page.phrase}
            </Button>
          </div>
        </header>

        <div className={ICON_LINK_GRID}>
          {samples.map((icon) => (
            <IconLink key={icon.name} icon={icon} style={page.style} />
          ))}
        </div>

        {/*
          The question both searches carry. The two words are used for the
          same thing elsewhere, and in this set they are two drawings, so the
          page says which is which and shows one icon in every style.
        */}
        <section className="mt-16 border-t pt-12">
          <h2 className="text-xl font-semibold tracking-tight">
            Two-tone or duotone
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Both use two colours, and in this set they are two different
            drawings. <StyleName page={twoTone} current={page} /> keeps the 2px
            outline and lays a pale plate behind every closed shape.{" "}
            <StyleName page={duotone} current={page} /> drops the outline: the
            grey is the shape, and only the detail stays black.
          </p>
          {specimen && (
            <ul className="mt-6 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
              {/* The order the set derives them in, stroke first. */}
              {stylesOf(specimen).map((style) => (
                <li
                  key={style}
                  className={cn(
                    "flex flex-col items-center gap-3 rounded-lg px-2 py-6",
                    style === page.style
                      ? "bg-background ring-1 ring-border"
                      : "bg-muted"
                  )}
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
                  <span
                    className={cn(
                      "text-sm",
                      style === page.style
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {style}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-16 border-t pt-12">
          <h2 className="text-xl font-semibold tracking-tight">In React</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Each style is its own entry point in one package, so the{" "}
            {page.phrase} drawing is the stroke drawing&apos;s import with one
            word added. The same drawings come as SVG files, through the CLI, on
            Iconify and in Figma: the{" "}
            <Link
              href="/install"
              className="underline underline-offset-2 hover:text-foreground"
            >
              install guide
            </Link>{" "}
            has each.
          </p>
          <div className="mt-6 max-w-3xl">
            <CodeBlock>
              {`${installSet("npm")}\n\n` +
                `import { ${example} } from "${importPath(page.style)}"\n` +
                `// sharp corners: "${importPath(page.style, "sharp")}"\n\n` +
                `<${example} />`}
            </CodeBlock>
          </div>
        </section>

        {/*
          Every shelf, so the style page leads into the subjects as the
          category pages lead into each other.
        */}
        <section className="mt-16 border-t pt-12">
          <h2 className="text-xl font-semibold tracking-tight">
            Every category
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {shelves.map((shelf) => (
              <li key={shelf.slug}>
                <Link
                  href={categoryHref(shelf)}
                  prefetch={false}
                  className="flex items-center gap-2 rounded-md bg-muted px-2.5 py-1 text-sm transition-colors hover:bg-muted-hover"
                >
                  {shelf.label}
                  <span className="text-muted-foreground tabular-nums">
                    {shelf.count.toLocaleString("en-US")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10">
          <Link
            href={browse}
            className="inline-flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            Browse all {count} in {page.phrase}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
