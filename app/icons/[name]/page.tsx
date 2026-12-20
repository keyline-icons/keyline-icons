import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArrowLeft } from "@/components/icons"
import { BrandMark } from "@/components/brand-mark"
import type { Corners, Style } from "@/components/glyph"
import { CopyName } from "@/components/copy-name"
import { DesignFileLinks } from "@/components/design-file-links"
import { Faq } from "@/components/faq"
import { IconDetail } from "@/components/icon-detail"
import { ICON_LINK_GRID, IconLink } from "@/components/icon-link"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Toaster } from "@/components/ui/sonner"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  avatarUrl,
  contributorsFor,
  initials,
  profileUrl,
} from "@/lib/icon-contributors"
import {
  containerFamily,
  iconDescription,
  iconFaq,
  iconHref,
  iconKeywords,
  iconSvgHref,
  iconMetaDescription,
  iconTitle,
  listOf,
  relatedIcons,
  relatedOrder,
  sharpStylesOf,
  stylesOf,
} from "@/lib/icon-pages"
import { categoryHref, categoryPageOf } from "@/lib/icon-categories"
import { aliasesFor, categoryOf } from "@/lib/icon-taxonomy"
import { paperFileForCategory } from "@/lib/paper-files"
import { authorsOf, isNewSince, loadIcons, type Icon } from "@/lib/icons"
import { iconJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE, SET_TITLE } from "@/lib/site-chrome"
import { styleHref, stylePageOf } from "@/lib/style-pages"
import { cn } from "@/lib/utils"

/**
 * A page per drawing, which this site deliberately did not have.
 *
 * The route policy ruled these out for as long as they would have been thin:
 * 414 pages differing only by a glyph is the doorway pattern, and the policy's
 * own condition for allowing them was that each carry real content of its own —
 * usage, the three styles side by side, related icons. That is what this is, so
 * the policy now allows them and `references/route-policy.md` records it.
 *
 * `generateStaticParams` names every icon and `dynamicParams` shuts the route to
 * anything else, so a made-up name is a hard 404 rather than a rendered page
 * about an icon that does not exist — which is a soft 404, and the one failure
 * that would put this route in Google's "crawled, not indexed" bucket at scale.
 *
 * Built ahead of time, one file per icon, and nothing here may read the
 * request. These rendered per request for the settings cookie, and that cost
 * more than it looked: no cache near the reader, nothing for a link to fetch
 * ahead of the click, and four to six seconds whenever no server was warm,
 * since a new one reads all 14,664 drawings before it can draw one. The cookie
 * is read in the browser now, by `IconDetail`, and `SETTINGS_PREPAINT` keeps
 * that from showing as a jump.
 */
export const dynamicParams = false

export async function generateStaticParams() {
  return (await loadIcons()).map((icon) => ({ name: icon.name }))
}

/** The icon, or `undefined`. Shared by the metadata and the render. */
async function findIcon(name: string): Promise<Icon | undefined> {
  return (await loadIcons()).find((icon) => icon.name === name)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>
}): Promise<Metadata> {
  const { name } = await params
  const icon = await findIcon(name)

  // `dynamicParams` already makes this unreachable in production. It is here so
  // that a name typed into the dev server answers with a 404 rather than a
  // crash inside the metadata pass, where the stack points at Next rather than
  // at the missing icon.
  if (!icon) return {}

  return pageMetadata({
    path: iconHref(icon.name),
    // The name and the noun, and on half the pages what is here. See
    // `iconTitle` and `titleSide`.
    title: iconTitle(icon.name),
    // The page's own sentence plus whatever synonyms the snippet has room for.
    description: iconMetaDescription(icon),
    // The card has less room and no keyword job: it says what the drawing is
    // and who it is for, and drops the three verbs.
    socialDescription:
      `The ${icon.name} icon in ${listOf(stylesOf(icon))}, ` +
      `drawn on a 24×24 grid for shadcn/ui.`,
  })
}

/** A titled block, matching the one on `/install`. */
function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t pt-12">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {description && (
        <p className="mt-2 text-base text-muted-foreground">{description}</p>
      )}
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** A tile's alt text, and the same file's name in the structured data. */
const tileAlt = (name: string, style: Style, corners: Corners) =>
  `${name} icon, ${style} style${corners === "sharp" ? ", sharp corners" : ""}`

/**
 * One style of the drawing as an image file, in one corner treatment.
 *
 * Two-tone and duotone link to their own pages. Until 17 Dec 2026 those pages
 * were linked from the landing page and the 42 shelves only, while every icon
 * page showed both styles and pointed nowhere: some 2,700 pages about the
 * style, none passing a link to the page that ranks for it. Stroke and fill
 * have no page, so their tiles stay pictures.
 */
function StyleTile({
  name,
  style,
  corners,
}: {
  name: string
  style: Style
  corners: Corners
}) {
  const page = stylePageOf(style)
  const tile = "flex flex-col items-center gap-3 rounded-lg bg-muted px-2 py-6"
  const body = (
    <>
      {/* A plain `<img>`, not `next/image`: on Vercel that appends
          `?dpl=<deployment>` to the address, so the image would change URL
          with every deploy and never match the one the sitemap lists (seen
          live, 29 Nov 2026). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconSvgHref(name, style, corners)}
        alt={tileAlt(name, style, corners)}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className="size-12 dark:invert"
      />
      <span
        className={cn(
          "text-sm text-muted-foreground",
          page && "transition-colors group-hover:text-foreground"
        )}
      >
        {style}
      </span>
    </>
  )

  if (!page) return <li className={tile}>{body}</li>
  return (
    <li>
      <Link
        href={styleHref(page)}
        className={cn(tile, "group transition-colors hover:bg-muted-hover")}
      >
        {body}
      </Link>
    </li>
  )
}

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const icons = await loadIcons()
  const icon = icons.find((candidate) => candidate.name === name)

  if (!icon) notFound()

  const category = categoryOf(icon.base)
  const shelf = categoryPageOf(category)
  const aliases = aliasesFor(icon.base)
  const family = containerFamily(icon, icons)
  const related = relatedIcons(icon, icons)
  const credits = contributorsFor(icon.name, authorsOf(icon.name))
  const description = iconDescription(icon)
  // Built once and used twice: the section renders it, the `FAQPage` node
  // quotes it. Two calls would be two chances for them to say different things.
  const faq = iconFaq(icon, icons)

  return (
    <>
      {/*
        Server-rendered in the body, like the homepage's. `metadata` has no
        field for structured data and Google reads it from either place, so it
        goes where it can be written from the same values the page renders.
      */}
      <script
        type="application/ld+json"
        // Built in `lib/seo.ts` from the icon's own name and this repo's
        // constants. No user input reaches it: the route is closed to any name
        // that is not a file on disk.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            iconJsonLd({
              name: icon.name,
              title: `${iconTitle(icon.name)} · ${SET_TITLE}`,
              // The same string the `<meta>` carries, so a consumer reading
              // both is not handed two descriptions of one page.
              description: iconMetaDescription(icon),
              keywords: iconKeywords(icon),
              faq,
              path: iconHref(icon.name),
              shelf: shelf && {
                name: shelf.label,
                path: categoryHref(shelf),
              },
              // The same files, in the same order, as the Styles section.
              images: (
                [
                  ["regular", stylesOf(icon)],
                  ["sharp", sharpStylesOf(icon)],
                ] as const
              ).flatMap(([corners, styles]) =>
                styles.map((style) => ({
                  path: iconSvgHref(icon.name, style, corners),
                  alt: tileAlt(icon.name, style, corners),
                }))
              ),
            })
          ),
        }}
      />

      <SiteNav />

      {/*
        The site's page container, exactly: padding inside `max-w-360`, the same
        box the bar, the grid and the footer use. It has to be that literal box
        and not a narrower measure centred inside it — this page is reached from
        the grid and leads back to it, and a column that agrees with the bar up
        to 1440px and then drifts away from it reads as two different sites.

        `/install` is the exception rather than the model: it is prose, and prose
        past about 75 characters stops being readable. Nothing here is prose at
        that length. The width instead goes to the two things that can use it —
        the code block, where a 24×24 path fits on one line rather than
        scrolling, and the related grid, which fills out to the browser's own
        column count.
      */}
      <main className="mx-auto w-full max-w-360 px-6 pb-16 lg:px-8">
        <Breadcrumb className="pt-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/icons" />}>
                Icons
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {/* The shelf between the grid and the drawing, linked to its own
                page. Other has none, so the trail skips it there. */}
            {shelf && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link href={categoryHref(shelf)} />}>
                    {shelf.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage className="font-mono">{icon.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="flex flex-col gap-6 pt-5 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col gap-3">
            {/*
              The heading is the file name, in the mono face it is written in
              everywhere else on the site. It has to be the name and not a
              prettified "Bell X": the name is what goes in an import, in a CLI
              argument and in the search field, and a heading that disagrees
              with the title is one Google rewrites.
            */}
            {/* One step down on a phone, like the hero. The longest name in the
                set is 35 characters, and at 4xl in a mono face that is four
                lines of heading before the drawing is even on screen. */}
            <h1 className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
              {/* The same click as the dock's, from the same component: the
                  name is what you came to take, and selecting it out of a
                  heading by hand is the thing this removes. */}
              <CopyName name={icon.name} iconClassName="size-6" />
            </h1>

            {/* The same sentence as the meta description, on purpose: a
                snippet the page does not back up is one Google replaces. */}
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              {/*
                The shelf's own page, where it has one: every drawing on the
                shelf as a link, so the chip is the way from one drawing to the
                rest of its kind. Other has no page, so it stays a label.
              */}
              {shelf ? (
                <Link
                  href={categoryHref(shelf)}
                  className="rounded-md bg-muted px-2 py-0.5 transition-colors hover:bg-muted-hover hover:text-foreground"
                >
                  {category}
                </Link>
              ) : (
                <span className="rounded-md bg-muted px-2 py-0.5">
                  {category}
                </span>
              )}

              {/*
                The dock's badge, on the page the dock links out to. The two
                show the same strip of facts about one drawing, and a name
                that is new in the panel and unmarked here reads as the page
                being out of date rather than the badge being a grid thing.

                Derived on the server, where the tag date lives. This is a
                server component, so it can simply ask; the grid has to be
                told, and is, in `app/icons/page.tsx`.
              */}
              {isNewSince(icon) && (
                <span className="flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[10px] leading-4 font-semibold tracking-wide text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  New
                </span>
              )}

              {icon.history && (
                <span className="flex flex-wrap items-center gap-x-2 tabular-nums">
                  {/* Unreleased until a tag covers it: an icon page that
                      claims a version anyone can install has to be right. */}
                  <span>
                    {icon.history.version
                      ? `v${icon.history.version}`
                      : "Unreleased"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Added{" "}
                    <time dateTime={icon.history.added}>
                      {icon.history.addedLabel}
                    </time>
                  </span>
                  {icon.history.updated !== icon.history.added && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        Updated{" "}
                        <time dateTime={icon.history.updated}>
                          {icon.history.updatedLabel}
                        </time>
                      </span>
                    </>
                  )}
                </span>
              )}
            </div>
          </div>

          {/*
            The right of the header: where this drawing came from, and where to
            open it. Who drew it is a line of text; the design files are
            buttons, because they leave the site.
          */}
          <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
            {/*
              The two design files, as marks with the label in a tooltip.

              It was one wide "Open in Figma" button until Paper's file existed
              too, and a second button in that shape would have put two labelled
              outline controls above a line of grey credit. `DesignFileLinks`
              is where the gating on each URL lives, and where the reasoning for
              dropping the words is written down.

              `icon-lg` so the pair matches the height of the `lg` controls the
              specimen column starts with, rather than shrinking against them.
            */}
            <DesignFileLinks
              size="icon-lg"
              /* Which of the two Paper files the mark opens follows the shelf,
                 the same table the browser's rail is built from. Resolved
                 here, on the server, so the table stays out of the page's
                 client bundle. */
              paperUrl={paperFileForCategory(category).url}
              className="flex items-center gap-2"
            />

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Drawn by</span>
              {credits.map((person) => {
                const avatar = avatarUrl(person)
                const profile = profileUrl(person)

                const face =
                  person.mark === "brand" ? (
                    <BrandMark className="size-5" />
                  ) : avatar ? (
                    <Image
                      src={avatar}
                      alt=""
                      width={40}
                      height={40}
                      className="size-5 rounded-full bg-muted"
                    />
                  ) : (
                    <span className="flex size-5 items-center justify-center rounded-full bg-muted text-[9px] font-medium text-foreground">
                      {initials(person.name)}
                    </span>
                  )

                return profile ? (
                  <a
                    key={person.id}
                    href={profile}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    {face}
                    {person.name}
                  </a>
                ) : (
                  <span key={person.id} className="flex items-center gap-1.5">
                    {face}
                    {person.name}
                  </span>
                )
              })}
            </div>
          </div>
        </header>

        <IconDetail icon={icon} />

        <div className="mt-16 flex flex-col gap-14">
          {/*
            The drawing in each style, side by side, as image files rather than
            inline SVG. Inline SVG is invisible to image search, and these four
            are the only pictures on the page a search engine can index: the
            set had never earned an image-search click when they were added
            (29 Nov 2026). Plain files, so their colour is fixed ink, inverted
            in dark mode; the interactive panel above stays the live drawing.

            Sharp has its own row from 17 Dec 2026. Before it the page had the
            word only as the panel's switch label and never showed the drawing,
            so a search for a sharp icon had little here to find.
          */}
          <Section
            title="Styles"
            description={`${icon.name} in each of the styles it is drawn in, with rounded and with sharp corners, as SVG files.`}
          >
            <div className="flex flex-col gap-6">
              {(
                [
                  ["regular", "Rounded", stylesOf(icon)],
                  ["sharp", "Sharp", sharpStylesOf(icon)],
                ] as const
              )
                .filter(([, , styles]) => styles.length > 0)
                .map(([corners, label, styles]) => (
                  <div key={corners}>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      {label}
                    </h3>
                    <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {styles.map((style) => (
                        <StyleTile
                          key={style}
                          name={icon.name}
                          style={style}
                          corners={corners}
                        />
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </Section>

          {aliases.length > 0 && (
            <Section
              title="Also called"
              description="What someone searching for this drawing would have typed instead. These are the words the browser's search matches on."
            >
              {/*
                Text, not links. The obvious destination is
                `/icons?search=<alias>`, which is a query-string variant of the
                browser and canonicals back to it; internal links point at
                canonical URLs only, so a row of them here would be 400-odd
                links into one page's duplicate address.
              */}
              <ul className="flex flex-wrap gap-2">
                {aliases.map((alias) => (
                  <li
                    key={alias}
                    className="rounded-md bg-muted px-3 py-1.5 text-base text-muted-foreground"
                  >
                    {alias}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {family.length > 1 && (
            <Section
              title="Containers"
              description="The same drawing boxed differently. Each is its own icon, with its own name."
            >
              <div className={ICON_LINK_GRID}>
                {family.map((variant) => (
                  <IconLink
                    key={variant.name}
                    icon={variant}
                    current={variant.name === icon.name}
                  />
                ))}
              </div>
            </Section>
          )}

          {related.length > 0 && (
            <Section title="Related icons" description={relatedOrder(icon)}>
              <div className={ICON_LINK_GRID}>
                {related.map((other) => (
                  <IconLink key={other.name} icon={other} />
                ))}
              </div>
            </Section>
          )}

          {/*
            The questions this page is actually asked, answered from this icon's
            own facts. It replaces a "Use it" block that said two of these
            things in prose: the same content is worth more as the question
            somebody typed than as a paragraph they have to find it in.

            Every question here is about this drawing, and the six that were not
            are gone — see the note on `iconFaq`. They were the same answers `/`
            and `/install` already give, repeated once per icon, which is what
            made this section the largest block of duplicate text on the site.
            The paragraph under the list is where they went.

            Answers are read straight out of `iconFaq` and rendered as text,
            because the `FAQPage` markup quotes the same array. Anything inline
            here — a link, a `<code>` — would make the markup a description of a
            page that does not exist, so the section's one link sits under the
            grid.
          */}
          <Section
            title="FAQ"
            description={`Answered from ${icon.name}'s own facts: its shelf, the styles it was drawn in, its siblings and its dates.`}
          >
            <Faq items={faq} />

            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              Questions about the set rather than about this drawing are
              answered where they belong.{" "}
              <Link
                href="/"
                className="underline underline-offset-2 hover:text-foreground"
              >
                The home page
              </Link>{" "}
              covers what the set is, how the three styles differ, why some
              icons come boxed and where the Figma file is;{" "}
              <Link
                href="/install"
                className="underline underline-offset-2 hover:text-foreground"
              >
                installing the set in a shadcn/ui project
              </Link>{" "}
              covers the React package, the CLI and using an icon without React.
              The {SET_LICENSE} licence is stated in the footer of every page.
            </p>
          </Section>
        </div>

        {/*
          Back to the grid, at the bottom where the page runs out. The
          breadcrumb at the top says the same thing; this one is for the visitor
          who has read to the end and is now looking for the next icon rather
          than for where they came from.
        */}
        <div className="mt-10">
          <Link
            href="/icons"
            className="inline-flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Browse all {icons.length.toLocaleString("en-US")} icons
          </Link>
        </div>
      </main>

      {/*
        The surface the copy failures are drawn on, and it was missing.

        Two things on this page call `toast.error` when the clipboard refuses:
        the name in the heading and the Copy button in the panel. Without a
        Toaster on the route both fired into nothing — the toast was created and
        had nowhere to render — so a refused copy looked exactly like a silent
        one. `/demo` carries the same note for the same reason: it is mounted per
        route, not in the layout, and every route that calls `toast` needs its
        own.
      */}
      <Toaster />

      <SiteFooter />
    </>
  )
}
