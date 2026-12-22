import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CategoryCard, CategoryLinks } from "@/components/category-links"
import { CodeBlock } from "@/components/code-block"
import { HoverLink } from "@/components/hover-link"
import { LiveScene } from "@/components/scenes"
import {
  ICON_LINK_GRID,
  ICON_PAGE_CONTAINER,
  IconLink,
} from "@/components/icon-link"
import { JsonLd } from "@/components/json-ld"
import { PackageHero, PackageSection } from "@/components/package-page"
import { SectionHead } from "@/components/section-head"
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
 * The screen the page opens on, per style. Two-tone's plates want furniture
 * and duotone's grey bodies want food: both have large drawings with an inside.
 */
const OPENS_ON: Partial<Record<StylePage["style"], string>> = {
  "two-tone": "Home",
  duotone: "Food & Drink",
}

/** Six more screens drawn in the style, each leading to its category. */
const AT_WORK = [
  "Devices",
  "Education",
  "Transport",
  "Maps",
  "Tools",
  "Weather",
]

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
    <span className="whitespace-nowrap text-foreground">{name}</span>
  ) : (
    <HoverLink
      href={styleHref(page)}
      className="whitespace-nowrap text-foreground underline underline-offset-2"
    >
      {name}
    </HoverLink>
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
  const picked = CATEGORY_PAGES.flatMap((shelf) =>
    categorySamples(categoryIcons(shelf, showing), 1)
  )
  // Whole rows at the desktop's eight to a row: the two left over sat alone at
  // the left edge, above a centred button.
  const samples = picked.slice(0, picked.length - (picked.length % 8))
  const shelves = CATEGORY_PAGES.flatMap((shelf) => {
    const list = categoryIcons(shelf, drawn)
    if (!list.length) return []
    /* One that shows the style, where the shelf has one. */
    const [sample] = categorySamples(categoryIcons(shelf, showing), 1)
    return {
      ...shelf,
      count: list.length,
      sample: sample ?? categorySamples(list, 1)[0]!,
    }
  })

  const opening = shelves.find((shelf) => shelf.label === OPENS_ON[page.style])
  const atWork = AT_WORK.flatMap((label) =>
    shelves.filter((shelf) => shelf.label === label)
  )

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
          crumb: page.heading,
          items: samples.map((icon) => ({
            name: icon.name,
            path: iconHref(icon.name),
          })),
        })}
      />
      <SiteNav />

      <main className="pb-20">
        <Breadcrumb className={`${ICON_PAGE_CONTAINER} pt-6`}>
          <BreadcrumbList className="justify-center">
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

        {/* The style's own sentence, the one its card on the landing page
            prints under the same name. */}
        <PackageHero
          title={
            // Or a phone breaks the line inside "two-tone".
            <>
              {count} free{" "}
              <span className="whitespace-nowrap">{page.phrase} icons</span>
            </>
          }
          lead={`${STYLE_BLURBS[page.style]} Rounded or sharp, for React, Figma and SVG, free under the ${SET_LICENSE} licence.`}
        />

        <div className={ICON_PAGE_CONTAINER}>
          {opening && (
            <div className="mx-auto max-w-3xl">
              <LiveScene page={opening} all={all} initial={page.style} />
            </div>
          )}

          {/* One from each category. All of them is the grid's job, and 160
              of them here was a wall. */}
          <div
            className={cn(
              ICON_LINK_GRID,
              "mt-10 max-sm:[&>*:nth-child(n+13)]:hidden"
            )}
          >
            {samples.map((icon) => (
              <IconLink key={icon.name} icon={icon} style={page.style} />
            ))}
          </div>
          {/* Under the icons it follows on from, where a category page has its
              own "Show all" (Zafar, 20 Dec 2026). */}
          <div className="mt-6 flex justify-center">
            <Button
              size="lg"
              render={<Link href={browse} />}
              nativeButton={false}
            >
              Browse all {page.phrase} icons
            </Button>
          </div>
        </div>

        {/*
          The question both searches carry. The two words are used for the
          same thing elsewhere, and in this set they are two drawings, so the
          page says which is which and shows one icon in every style.
        */}
        <PackageSection title="Two-tone or duotone">
          <p className="text-center text-base leading-relaxed text-balance text-muted-foreground">
            Both use two colours, and in this set they are two different
            drawings. <StyleName page={twoTone} current={page} /> keeps the 2px
            outline and lays a pale plate behind every closed shape.{" "}
            <StyleName page={duotone} current={page} /> drops the outline: the
            grey is the shape, and only the detail stays black.
          </p>
          {specimen && (
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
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
        </PackageSection>

        <PackageSection title="Use them in React">
          <CodeBlock>
            {`${installSet("npm")}\n\n` +
              `import { ${example} } from "${importPath(page.style)}"\n` +
              `// sharp corners: "${importPath(page.style, "sharp")}"\n\n` +
              `<${example} />`}
          </CodeBlock>
          <p className="mt-6 text-center text-base leading-relaxed text-balance text-muted-foreground">
            The {page.phrase} drawing is the stroke drawing&apos;s import with
            one word added. The same drawings come as SVG files, through the
            command line, on Iconify and in Figma: the{" "}
            <Link
              href="/install"
              className="underline underline-offset-2 hover:text-foreground"
            >
              install guide
            </Link>{" "}
            has each.
          </p>
        </PackageSection>

        {/*
          Every shelf, so the style page leads into the subjects as the
          category pages lead into each other: six as their own app screens,
          the rest as links.
        */}
        <section className={`${ICON_PAGE_CONTAINER} pt-16 lg:pt-20`}>
          <SectionHead title={`${page.heading} by category`} />
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 sm:gap-y-9 lg:grid-cols-3">
            {atWork.map((shelf) => (
              <li key={shelf.slug}>
                <CategoryCard category={shelf} all={all} style={page.style} />
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <CategoryLinks
              categories={shelves.filter((shelf) => !atWork.includes(shelf))}
              style={page.style}
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
