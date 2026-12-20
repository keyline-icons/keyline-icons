import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ExpoLogo, ReactLogo } from "@/components/brand-logos"
import { CodeTabs } from "@/components/code-tabs"
import { FaqSection } from "@/components/faq"
import { Glyph } from "@/components/glyph"
import { Terminal } from "@/components/icons"
import { IconChoices } from "@/components/icon-choices"
import { ICON_PAGE_CONTAINER, IconLink } from "@/components/icon-link"
import { IconScene } from "@/components/icon-scene"
import { IconShelf } from "@/components/icon-shelf"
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
import { categoryFaq } from "@/lib/faq"
import {
  CATEGORIES_PATH,
  CATEGORY_PAGES,
  SHELF_LEAD,
  categoryBySlug,
  categoryDescription,
  categoryHref,
  categoryIcons,
  categoryLead,
  categorySamples,
} from "@/lib/icon-categories"
import { choicesFor, namesIn, sceneFor } from "@/lib/icon-choices"
import {
  CLI_PACKAGE,
  REACT_NATIVE_PACKAGE,
  REACT_PACKAGE,
  componentName,
  installSet,
} from "@/lib/icon-code"
import { iconHref, stylesOf } from "@/lib/icon-pages"
import { loadIcons, type Icon } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"
import { styleHref, stylePageOf } from "@/lib/style-pages"

/**
 * One shelf at its own address: what it is for, its drawings as links to their
 * own pages, the same icons inside an app, which to pick for which job, and the
 * code to use them. See `lib/icon-categories.ts` for why the site has these.
 *
 * It was a heading over the whole wall of tiles until 20 Dec 2026, with the
 * advice in six small cards under it, up to thirty rows down. A visitor from a
 * search for "AI icons" wants to know which one, what it looks like in a
 * product and how to get it, so those now come after four rows of icons rather
 * than after all of them.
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

const artFor = (icon: Icon) => icon.art.stroke ?? icon.art[stylesOf(icon)[0]!]!

/** Three rows of the panel as code, for each way the set is installed. */
function codeFor(rows: readonly { icon: string; label: string }[]) {
  const names = rows.map((row) => row.icon)
  const components = names.map(componentName)
  const first = components[0]!

  return [
    {
      id: "react",
      label: "React",
      logo: <ReactLogo className="size-4 shrink-0" />,
      note: "For another style, change the import to /two-tone, /duotone or /fill. The names stay the same.",
      code:
        `${installSet("npm")}\n\n` +
        `import { ${[...components].sort().join(", ")} } from "${REACT_PACKAGE}"\n\n` +
        rows
          .map(
            (row) =>
              `<button><${componentName(row.icon)} className="size-5" /> ${row.label}</button>`
          )
          .join("\n"),
      target: "category:react",
    },
    {
      id: "expo",
      label: "Expo",
      logo: <ExpoLogo className="size-4 shrink-0" />,
      note: "Each icon comes from its own file, so the app carries only what it uses.",
      code:
        `npx expo install ${REACT_NATIVE_PACKAGE} react-native-svg\n\n` +
        rows
          .map(
            (row) =>
              `import { ${componentName(row.icon)} } from "${REACT_NATIVE_PACKAGE}/icons/${row.icon}"`
          )
          .join("\n") +
        `\n\n<${first} size={20} color="#2563eb" />`,
      target: "category:expo",
    },
    {
      id: "svg",
      label: "SVG files",
      logo: <Terminal className="size-4 shrink-0" />,
      note: "Copies the files into your project, for any framework or none.",
      code: `npx ${CLI_PACKAGE} add ${names.join(" ")} --out src/icons`,
      target: "category:cli",
    },
  ]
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

  const others = CATEGORY_PAGES.flatMap((other) => {
    const list = categoryIcons(other, all)
    if (other.slug === page.slug || !list.length) return []
    return {
      ...other,
      count: list.length,
      sample: categorySamples(list, 1)[0]!,
    }
  })

  const choices = choicesFor(page)
  const scene = sceneFor(page)
  const choicesTitle = `Which ${page.phrase} icon to use`
  const faq = categoryFaq(page.phrase, icons.length)
  const count = icons.length.toLocaleString("en-US")
  const byName = new Map(all.map((icon) => [icon.name, icon]))

  const shelf = categoryLead(icons, [
    ...choices.map((choice) => choice.icon),
    ...(scene?.rows ?? []).map((row) => row.icon),
    ...choices.flatMap((choice) => namesIn(choice.why)),
  ])
  const code = codeFor(
    scene?.rows.slice(0, 3) ??
      icons.map((icon) => ({
        icon: icon.name,
        label: componentName(icon.name),
      }))
  )

  // The two styles with pages of their own, linked under the panel that has
  // just shown them: one link from each shelf, in words that say where it goes.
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
          items: shelf.map((icon) => ({
            name: icon.name,
            path: iconHref(icon.name),
          })),
        })}
      />
      <JsonLd data={faqJsonLd({ faq, path: categoryHref(page) })} />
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

        <PackageHero
          mark={<Glyph art={artFor(shelf[0]!)} size={32} stroke={2} />}
          title={page.heading}
          tail={page.use}
          lead={`${count} ${icons.length === 1 ? "icon" : "icons"} in four styles, rounded or sharp. Free under the ${SET_LICENSE} licence.`}
        >
          {choices.length > 0 && (
            <Button
              size="lg"
              render={<a href="#which-to-use" />}
              nativeButton={false}
            >
              {choicesTitle}
            </Button>
          )}
          <Button
            size="lg"
            variant={choices.length > 0 ? "ghost" : "default"}
            render={<Link href="/icons" />}
            nativeButton={false}
          >
            Browse all {all.length.toLocaleString("en-US")} icons
          </Button>
        </PackageHero>

        <div className={ICON_PAGE_CONTAINER}>
          <IconShelf
            clamp={icons.length > SHELF_LEAD + 8}
            short={icons.length < 8}
            label={`Show all ${count} ${page.phrase} icons`}
          >
            {shelf.map((icon) => (
              <IconLink key={icon.name} icon={icon} />
            ))}
          </IconShelf>
        </div>

        {scene && (
          <PackageSection
            title={`${page.heading} in an app`}
            lead="At 20 pixels, beside real labels. Switch the style and the corners to find your look."
          >
            <IconScene
              title={scene.title}
              rows={scene.rows.map((row) => {
                const icon = byName.get(row.icon)!
                return { ...row, art: icon.art, sharp: icon.sharp }
              })}
            />
            <p className="mt-4 text-center text-sm text-balance text-muted-foreground">
              More about the{" "}
              <Link
                href={styleHref(twoTone)}
                className="underline underline-offset-2 hover:text-foreground"
              >
                two-tone
              </Link>{" "}
              and{" "}
              <Link
                href={styleHref(duotone)}
                className="underline underline-offset-2 hover:text-foreground"
              >
                duotone
              </Link>{" "}
              styles.
            </p>
          </PackageSection>
        )}

        {choices.length > 0 && (
          <section
            id="which-to-use"
            className={`${ICON_PAGE_CONTAINER} scroll-mt-4 pt-16 lg:pt-20`}
          >
            <SectionHead
              title={choicesTitle}
              lead="The icon that fits each job, beside the one it gets mixed up with."
            />
            <div className="mt-8">
              <IconChoices choices={choices} all={all} />
            </div>
          </section>
        )}

        <PackageSection title="Use them in your project">
          <CodeTabs label="How to install" tabs={code} />
        </PackageSection>

        <FaqSection items={faq} className="px-6 pt-16 lg:px-8 lg:pt-20">
          <Link href="/install">How to install the set</Link>
        </FaqSection>

        {/*
          Every other shelf, so each category page links the rest and the hub
          is one way in among many rather than the only one.
        */}
        <section className={`${ICON_PAGE_CONTAINER} pt-16 lg:pt-20`}>
          <SectionHead title="More categories" />
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={categoryHref(other)}
                  prefetch={false}
                  className="flex h-9 items-center gap-2 rounded-lg bg-muted px-3 text-sm transition-colors hover:bg-muted-hover"
                >
                  <Glyph art={artFor(other.sample)} size={16} stroke={2} />
                  {other.label}
                  <span className="text-muted-foreground tabular-nums">
                    {other.count.toLocaleString("en-US")}
                  </span>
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
