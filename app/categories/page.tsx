import type { Metadata } from "next"
import Link from "next/link"

import { Glyph } from "@/components/glyph"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { ICON_PAGE_CONTAINER } from "@/components/icon-link"
import { SiteNav } from "@/components/site-nav"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  CATEGORIES_PATH,
  CATEGORY_PAGES,
  categoryHref,
  categoryIcons,
  categorySamples,
} from "@/lib/icon-categories"
import { stylesOf } from "@/lib/icon-pages"
import { loadIcons } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"

/** Every shelf with something on it, with its drawings. */
async function shelves() {
  const all = await loadIcons()
  const list = CATEGORY_PAGES.map((page) => ({
    page,
    icons: categoryIcons(page, all),
  })).filter((shelf) => shelf.icons.length > 0)
  return { all, list }
}

export async function generateMetadata(): Promise<Metadata> {
  const { all, list } = await shelves()
  return pageMetadata({
    path: CATEGORIES_PATH,
    title: "Free icons by category",
    description:
      `Browse ${all.length.toLocaleString("en-US")} free icons on ${list.length} shelves, ` +
      `from arrows and charts to weather and animals. Stroke, two-tone, duotone and fill, rounded or sharp.`,
  })
}

/**
 * The shelves, each as a card that links its page: the hub the category
 * pages hang from, and the one place a reader can see them all side by side
 * outside the grid's rail.
 */
export default async function Page() {
  const { all, list } = await shelves()

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata(), {
          type: "CollectionPage",
          trail: [{ name: "Icons", path: "/icons" }],
          items: list.map(({ page }) => ({
            name: page.heading,
            path: categoryHref(page),
          })),
        })}
      />
      <SiteNav />

      <main className={`${ICON_PAGE_CONTAINER} pb-16`}>
        <Breadcrumb className="pt-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/icons" />}>
                Icons
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Categories</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="flex max-w-3xl flex-col gap-3 pt-5 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Icons by category
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {all.length.toLocaleString("en-US")} icons on {list.length} shelves.
            Each shelf has a page with every drawing on it, and every drawing
            comes in stroke, two-tone, duotone and fill, rounded or sharp.
          </p>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ page, icons }) => (
            <li key={page.slug}>
              <Link
                href={categoryHref(page)}
                className="flex h-full flex-col gap-4 rounded-lg bg-muted p-4 transition-colors hover:bg-muted-hover"
              >
                {/* A sample of the shelf rather than one emblem: the card
                    should show what is on it, the way the rail's glyph does
                    at a smaller size. */}
                <span
                  aria-hidden="true"
                  className="flex items-center gap-3 text-foreground"
                >
                  {categorySamples(icons, 6).map((icon) => (
                    <Glyph
                      key={icon.name}
                      art={icon.art.stroke ?? icon.art[stylesOf(icon)[0]!]!}
                      size={24}
                      stroke={2}
                    />
                  ))}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium">{page.heading}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {icons.length.toLocaleString("en-US")}
                    </span>
                  </span>
                  <span className="line-clamp-2 text-sm text-muted-foreground">
                    {page.blurb}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>

      <SiteFooter />
    </>
  )
}
