import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"

import {
  parseSettings,
  SETTINGS_COOKIE,
  SETTINGS_DEFAULTS,
  SORTS,
} from "@/lib/browser-settings"
import type { BrowserIcon, GridIcon, Style } from "@/components/glyph"
import { isNewSince, loadIcons, STYLES } from "@/lib/icons"
import { CORNERS, type Corners } from "@/components/glyph"
import { categoryLabelBySlug, categoryLinks } from "@/lib/icon-categories"
import { DOCK_SAMPLES, gridPageCount } from "@/lib/icon-pages"
import { pageOf, viewOf } from "@/lib/icon-view"
import { iconsOnScreen } from "@/lib/icon-search"
import { styleHref, treatmentHref } from "@/lib/icon-treatments"
import { repoStars } from "@/lib/github"
import { searchSuggestions } from "@/lib/search-suggestions"
import { pageMetadata } from "@/lib/seo"
import { CategoryLinks } from "@/components/category-links"
import { HoverLink } from "@/components/hover-link"
import { IconLibrary } from "@/components/icon-library"
import { SectionHead } from "@/components/section-head"
import { SET_LICENSE, SET_TAGLINE } from "@/lib/site-chrome"
import { STYLE_PAGES, styleHref as stylePageHref } from "@/lib/style-pages"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { StarPrompt } from "@/components/star-prompt"
import { Toaster } from "@/components/ui/sonner"

/** What an icon off this page needs to be filtered, sorted and counted. */
function offScreen(icon: BrowserIcon): GridIcon {
  const { name, base, container, isNew, history, art } = icon
  const styles = STYLES.filter((style) => art[style])
  return {
    name,
    base,
    container,
    ...(isNew && { isNew }),
    ...(history && {
      history: { added: history.added, addedLabel: history.addedLabel },
    }),
    ...(styles.length < STYLES.length && { styles }),
  }
}

/**
 * Generated rather than declared, for one word in it: the count.
 *
 * "360 icons" is the page's headline fact and the reason someone clicks the
 * result, so it has to be in the title and the description, and it has to be
 * read off disk, because a number typed into a string is a claim with an expiry
 * date on it and nothing in the build would ever catch it going stale.
 *
 * `loadIcons` memoises for the life of the process, so calling it here and
 * again in the page body costs one read of the icon directories, not two.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[]
    sort?: string | string[]
    category?: string | string[]
  }>
}): Promise<Metadata> {
  const total = (await loadIcons()).length
  const params = await searchParams
  /*
    A page of another order is not the indexed page of that number. Page 3 by
    newest holds different drawings from `/icons?page=3`, so it takes the bare
    canonical every other query form does rather than claiming to be a copy of
    a page it is not. The cookie is not read here: a crawler sends none, so the
    order it is served is always name order. Page 2 of one category is the same
    case: other drawings under the same number.
  */
  const sorted = SORTS.some(
    (known) => known === params.sort && known !== SETTINGS_DEFAULTS.sort
  )
  const page =
    sorted || categoryLabelBySlug(params.category)
      ? undefined
      : pageOf(params.page, total)

  /*
    Pages 2 and on are their own pages, with their own canonical, and not
    copies of `/icons`: each shows a different 120 drawings. Google's own
    advice for a paged list is exactly this, and pointing them all at page 1
    is the thing it warns against, because the drawings past page 1 are then
    on no page it keeps. Every other query form still canonicals to `/icons`;
    `?page=` is the one that changes what is listed rather than how.
  */
  if (page) {
    const pages = gridPageCount(total)
    return pageMetadata({
      path: `/icons?page=${page}`,
      title: `Browse ${total.toLocaleString("en-US")} free icons, page ${page} of ${pages}`,
      description:
        `Page ${page} of ${pages} of ${total.toLocaleString("en-US")} free ${SET_LICENSE}-licensed icons, ` +
        `in stroke, two-tone, duotone and fill, rounded or sharp. Copy any icon as SVG or JSX.`,
      socialDescription: `${SET_TAGLINE}. ${total.toLocaleString("en-US")} free icons in stroke, two-tone, duotone and fill, rounded or sharp.`,
    })
  }

  return pageMetadata({
    // The browser's own address, self-referencing as every canonical here is.
    // `/` used to 308 here and now renders the landing page instead, so the two
    // are separate pages with separate canonicals: this one is the grid, that
    // one is the set. Neither redirects to the other and neither repeats the
    // other's content, which is the whole condition for both being indexed.
    path: "/icons",
    // This page led with the brand and opted out of the layout's
    // `%s · Keyline Icons` template to do it, for as long as it was the site's
    // front door. `/` is a real page again and has taken that title, word for
    // word, because the brand belongs to the address the brand is linked by.
    //
    // What is left is the better title for what this page actually is: the one
    // someone lands on when they are looking for an icon rather than for a set.
    // Three decisions in it:
    //
    // - The verb leads. "Browse" is the intent, and Google weights the front of
    //   a title.
    // - "free" stays, because it is the first thing anyone comparing icon sets
    //   checks, and it is only sayable because there is a `LICENSE` file behind
    //   it. See `SET_LICENSE`.
    // - The count stays. "414 free icons" is the one number that separates this
    //   from every other free set in the results, and it is read off disk
    //   rather than typed, so it cannot go stale.
    //
    // And one word deliberately not in it: **SVG**. It was there, for the query
    // rather than for the reader, and it is a claim about format on a page that
    // is not about formats. The same drawings already leave here as JSX and as
    // React components, the set is also a published Figma Community file,
    // and whatever ships next would make the word narrower still. A title that
    // names one output is a title that has to be rewritten every time another
    // one is added. The description below is where formats belong, because it
    // can list them rather than pick one.
    //
    // It goes through the template rather than around it, so the result reads
    // "Browse 414 free icons · Keyline Icons": the job first, the set second,
    // and no page on the site claiming the name twice.
    title: `Browse ${total.toLocaleString("en-US")} free icons`,
    // The same phrase the hero under it carries, word for word. This page said
    // "three weights" while its own first line said "Stroke, two-tone, duotone and fill,
    // rounded or sharp", which is one page describing itself two ways.
    description:
      `Search ${total.toLocaleString("en-US")} free ${SET_LICENSE}-licensed icons in stroke, two-tone, ` +
      `duotone and fill, rounded or sharp. Set your size and stroke, then copy ` +
      `any icon as SVG or JSX.`,
    // The card has no keyword job and less room, so it says the thing the
    // page says out loud instead.
    socialDescription: `${SET_TAGLINE}. ${total.toLocaleString("en-US")} free icons in stroke, two-tone, duotone and fill, rounded or sharp.`,
  })
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    icon?: string | string[]
    "icon-style"?: string | string[]
    "icon-corners"?: string | string[]
    search?: string | string[]
    style?: string | string[]
    shape?: string | string[]
    category?: string | string[]
    corners?: string | string[]
    sort?: string | string[]
    page?: string | string[]
  }>
}) {
  /*
   * Badged here rather than in the grid. The comparison needs the tag date out
   * of `lib/icon-history.json`, and `lib/icons.ts` reads the icon directories
   * off disk, so the client component that draws the tiles cannot import it to
   * ask. It carries the answer instead.
   */
  const icons = (await loadIcons()).map((icon) =>
    isNewSince(icon) ? { ...icon, isNew: true } : icon
  )

  // Reading the cookie is what lets the first paint already be your grid, at
  // the cost of rendering per request rather than once at build.
  const settings = parseSettings((await cookies()).get(SETTINGS_COOKIE)?.value)

  /*
   * What the address asks for: the search, the filters, the page and the open
   * drawing, which the browser writes back as it is used, so the address of
   * what is on screen can be copied and sent. `lib/icon-view.ts` reads it, here
   * and again in the browser.
   *
   * None of it is how an icon is *addressed* for a crawler.
   * `/icons/circle-arrow-down` is, and it is the canonical, indexed page; this
   * one canonicalises to a bare `/icons` on its own, because its canonical is
   * already absolute and self-referencing.
   *
   * Corners and sort are saved settings rather than page state, so a link that
   * names one draws the page that way without writing the cookie: the reader's
   * own preference survives until they change something themselves.
   */
  const params = await searchParams
  const view = viewOf((key) => params[key as keyof typeof params], icons)
  const corners = view.corners ?? settings.corners
  const shownStyle = view.style ?? "stroke"

  /*
   * The drawings on screen, in the treatment the page opens in, and a line of
   * facts for every other icon.
   *
   * Every icon used to arrive in all four styles, so the page was 6.4 MB of
   * HTML with 120 tiles on it: past the 2 MB at which Google stops reading, and
   * downloaded again on every visit since the cookie makes this render per
   * request. The rest is now a static file the browser fetches right after load
   * (`lib/icon-treatments.ts`, `hooks/use-treatments.ts`), once for all pages.
   *
   * The 120 are the ones this address shows, whatever it is narrowed by,
   * so every page of the grid still has its real tiles and links in the HTML.
   * The open icon comes too, in the grid's treatment, which is the only one
   * the panel shows now.
   */
  const carried = [corners]
  const onScreen = new Set(
    iconsOnScreen(icons, {
      query: view.query,
      style: shownStyle,
      shape: view.shape ?? "all",
      category: view.category ?? "all",
      corners,
      sort: view.sort ?? settings.sort,
      page: view.page ?? 1,
    }).map((icon) => icon.name)
  )
  if (view.icon) onScreen.add(view.icon)
  // The dock draws its style and corner choices on these two; see
  // `DOCK_SAMPLES`.
  onScreen.add(DOCK_SAMPLES.style)
  onScreen.add(DOCK_SAMPLES.corners)

  const payload = icons.map((icon) =>
    onScreen.has(icon.name)
      ? {
          ...icon,
          art: carried.includes("regular") ? icon.art : {},
          sharp: carried.includes("sharp") ? icon.sharp : {},
        }
      : offScreen(icon)
  )
  const treatments = Object.fromEntries(
    await Promise.all(
      CORNERS.map(async (known) => [known, await treatmentHref(known)] as const)
    )
  ) as Record<Corners, string>
  // All eight, not the one on screen: Back can open this page on another view
  // than the one it was sent for, and that view's drawings come first too.
  const styles = Object.fromEntries(
    await Promise.all(
      CORNERS.map(async (known) => [
        known,
        Object.fromEntries(
          await Promise.all(
            STYLES.map(async (style) => [style, await styleHref(known, style)])
          )
        ),
      ])
    )
  ) as Record<Corners, Record<Style, string>>

  return (
    <>
      {/*
        No structured data on this page any more, and the omission is
        deliberate. It used to emit `homeJsonLd`, the `WebSite` plus
        `SoftwareApplication` graph that describes the set, because for a while
        this page was the site's front door. `app/page.tsx` is, so the graph
        went with the title: `SoftwareApplication` describes the application,
        and this is one page inside it. Two pages declaring themselves to be the
        same entity is worse than one page declaring nothing.

        Nothing replaces it. A `CollectionPage` node here would restate what the
        markup already says, and the icon pages' `isPartOf` points at the
        `WebSite` node by `@id`, which now resolves to a page that actually
        exists.
      */}
      <SiteNav />
      <div className="mx-auto w-full max-w-360 px-6 py-10 lg:px-8">
        <IconLibrary
          icons={payload}
          treatments={treatments}
          carried={carried}
          styles={styles}
          suggestions={searchSuggestions(icons)}
          settings={settings}
        />

        {/*
          There was an FAQ section under the grid here, ten questions from
          `siteFaq()`. It was the only prose on this page, which is the one
          thing worth knowing about dropping it: the page is now a grid and
          nothing else, so a search result has the title and the meta
          description to quote and no sentence off the page itself.

          Its `FAQPage` node went with it, in the same change. Structured data
          may only describe what the page actually renders, and a node quoting
          answers that are no longer on screen is the violation, not the
          shortcut. `siteFaq()` itself is gone from `lib/faq.ts` too, rather
          than left there unrendered; `/install` and the icon pages keep their
          own.
        */}
        {/*
          The shelves as pages. The rail filters in place and links only the
          hub, and so did a line here until 22 Dec 2026, when Google had read
          the hub and still not opened 37 of the 42 pages behind it.
        */}
        <section className="mx-auto max-w-5xl pt-16 lg:pt-20">
          <SectionHead title="Icons by category" />
          <div className="mt-8">
            <CategoryLinks categories={categoryLinks(icons)} />
          </div>
        </section>
        {/*
          The style pages, the same way. Until 17 Dec 2026 the grid, the page
          a style is chosen on, never linked to either of them; the anchor
          text is the search each page is for.
        */}
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Looking for one style?{" "}
          {STYLE_PAGES.map((page, at) => (
            <span key={page.slug}>
              {at > 0 && " or "}
              <HoverLink
                href={stylePageHref(page)}
                className="underline underline-offset-2 transition-colors hover:text-foreground"
              >
                {at === 0 ? page.heading : `${page.phrase} icons`}
              </HoverLink>
            </span>
          ))}
          .
        </p>
        {/*
          The way out for a reader whose product needs drawings the set does not
          have.
        */}
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Need icons drawn for your own product?{" "}
          <Link
            href="/custom?ref=icons"
            prefetch={false}
            className="underline underline-offset-2 transition-colors hover:text-foreground"
          >
            Custom icons
          </Link>
          , on the same grid.
        </p>
        <Toaster />
        {/*
          Read again rather than handed down from the bar: `repoStars` caches
          for an hour, so this is the bar's number without a second call.
        */}
        <StarPrompt stars={await repoStars()} />
      </div>
      <SiteFooter />
    </>
  )
}
