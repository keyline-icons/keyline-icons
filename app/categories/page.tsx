import type { Metadata } from "next"
import Link from "next/link"

import { CategoryCard } from "@/components/category-links"
import { JsonLd } from "@/components/json-ld"
import { PackageHero } from "@/components/package-page"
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
    // Word for word the `h1`.
    title: `${all.length.toLocaleString("en-US")} free icons by category`,
    description:
      `Browse ${all.length.toLocaleString("en-US")} free icons in ${list.length} categories, ` +
      `from arrows and charts to weather and animals. Stroke, two-tone, duotone and fill, rounded or sharp.`,
  })
}

/**
 * The shelves, each as its own app screen over its name: the hub the category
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
              <BreadcrumbPage>Categories</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <PackageHero
          title={`${all.length.toLocaleString("en-US")} free icons by category`}
          lead="Open one to see its icons at work, which one fits which job, and the code to use them."
        />

        <ul
          className={`${ICON_PAGE_CONTAINER} grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 sm:gap-y-9 lg:grid-cols-3`}
        >
          {list.map(({ page, icons }) => (
            <li key={page.slug}>
              <CategoryCard
                category={{
                  ...page,
                  count: icons.length,
                  sample: categorySamples(icons, 1)[0]!,
                }}
                all={all}
              />
            </li>
          ))}
        </ul>
      </main>

      <SiteFooter />
    </>
  )
}
