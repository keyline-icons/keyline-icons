import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArrowLeft } from "@/components/icons"
import { IconChoices } from "@/components/icon-choices"
import {
  ICON_LINK_GRID,
  ICON_PAGE_CONTAINER,
  IconLink,
} from "@/components/icon-link"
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
import {
  CATEGORIES_PATH,
  CATEGORY_PAGES,
  categoryBySlug,
  categoryDescription,
  categoryHref,
  categoryIcons,
} from "@/lib/icon-categories"
import { choicesFor } from "@/lib/icon-choices"
import { iconHref } from "@/lib/icon-pages"
import { loadIcons } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"
import { styleHref, stylePageOf } from "@/lib/style-pages"

/**
 * One shelf at its own address: its sentence, and every drawing on it as a
 * link to that drawing's page. See `lib/icon-categories.ts` for why the site
 * has these.
 *
 * Built ahead, one file per shelf, and closed to anything else, so a made-up
 * slug is a real 404 rather than an empty shelf. A shelf with nothing on it
 * gets no page for the same reason.
 */
export const dynamicParams = false

export async function generateStaticParams() {
  const icons = await loadIcons()
  return CATEGORY_PAGES.filter(
    (page) => categoryIcons(page, icons).length > 0
  ).map((page) => ({ slug: page.slug }))
}

type Props = { params: Promise<{ slug: string }> }

async function find(slug: string) {
  const page = categoryBySlug(slug)
  if (!page) return undefined
  const all = await loadIcons()
  return { page, all, icons: categoryIcons(page, all) }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find((await params).slug)
  if (!found) return {}
  const { page, icons } = found

  return pageMetadata({
    path: categoryHref(page),
    // The query, in the order it is typed, with the count that sets the set
    // apart from the other free ones: "62 free weather icons". The template
    // adds the set's name.
    title: `${icons.length.toLocaleString("en-US")} free ${page.phrase} icons`,
    description: categoryDescription(page, icons),
  })
}

export default async function Page({ params }: Props) {
  const found = await find((await params).slug)
  if (!found || found.icons.length === 0) notFound()
  const { page, all, icons } = found

  const others = CATEGORY_PAGES.map((other) => ({
    ...other,
    count: categoryIcons(other, all).length,
  })).filter((other) => other.slug !== page.slug && other.count > 0)

  const choices = choicesFor(page)
  const choicesTitle = `Which ${page.phrase} icon to use`

  // The two styles with pages of their own, linked where the sentence below
  // names them: one link from each shelf, in words that say where it goes.
  const twoTone = stylePageOf("two-tone")!
  const duotone = stylePageOf("duotone")!

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata({ params }), {
          type: "CollectionPage",
          trail: [
            { name: "Icons", path: "/icons" },
            { name: "Categories", path: CATEGORIES_PATH },
          ],
          items: icons.map((icon) => ({
            name: icon.name,
            path: iconHref(icon.name),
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
              <BreadcrumbLink render={<Link href={CATEGORIES_PATH} />}>
                Categories
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{page.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="flex max-w-3xl flex-col gap-3 pt-5 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {page.heading}
          </h1>
          {/* The shelf's own sentence, the one the Figma catalogue prints
              under the same heading. */}
          <p className="text-lg leading-relaxed text-muted-foreground">
            {page.blurb}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            {icons.length.toLocaleString("en-US")}{" "}
            {icons.length === 1 ? "icon" : "icons"}, each in stroke,{" "}
            <Link
              href={styleHref(twoTone)}
              className="underline underline-offset-2 hover:text-foreground"
            >
              two-tone
            </Link>
            ,{" "}
            <Link
              href={styleHref(duotone)}
              className="underline underline-offset-2 hover:text-foreground"
            >
              duotone
            </Link>{" "}
            and fill, rounded or sharp, and free under the {SET_LICENSE}{" "}
            licence. Open one for its SVG, its JSX and the command that{" "}
            <Link
              href="/install"
              className="underline underline-offset-2 hover:text-foreground"
            >
              installs it
            </Link>
            .
          </p>
          {/* The advice sits under the wall of icons, which runs to thirty rows
              on the longest shelf, so nobody would meet it by scrolling. */}
          {choices.length > 0 && (
            <p className="text-base leading-relaxed text-muted-foreground">
              Not sure which one fits?{" "}
              <a
                href="#which-to-use"
                className="underline underline-offset-2 hover:text-foreground"
              >
                {choicesTitle}
              </a>
              .
            </p>
          )}
        </header>

        <div className={ICON_LINK_GRID}>
          {icons.map((icon) => (
            <IconLink key={icon.name} icon={icon} />
          ))}
        </div>

        {choices.length > 0 && (
          <IconChoices
            id="which-to-use"
            title={choicesTitle}
            choices={choices}
            all={all}
          />
        )}

        {/*
          Every other shelf, so each category page links the rest and the hub
          is one way in among many rather than the only one.
        */}
        <section className="mt-12 border-t pt-12">
          <h2 className="text-xl font-semibold tracking-tight">
            Other categories
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={categoryHref(other)}
                  prefetch={false}
                  className="flex items-center gap-2 rounded-md bg-muted px-2.5 py-1 text-sm transition-colors hover:bg-muted-hover"
                >
                  {other.label}
                  <span className="text-muted-foreground tabular-nums">
                    {other.count.toLocaleString("en-US")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10">
          <Link
            href="/icons"
            className="inline-flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Browse all {all.length.toLocaleString("en-US")} icons
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
