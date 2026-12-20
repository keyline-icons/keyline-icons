import type { MetadataRoute } from "next"

import { BLOG_POSTS, blogPageCount, blogPageHref, postHref } from "@/lib/blog"
import {
  CATEGORY_PAGES,
  categoryHref,
  categoryIcons,
  categoryUpdated,
} from "@/lib/icon-categories"
import {
  gridPageCount,
  gridPageHref,
  iconHref,
  iconSvgHref,
  sharpStylesOf,
  stylesOf,
} from "@/lib/icon-pages"
import { loadIcons, SET_RELEASES } from "@/lib/icons"
import { absoluteUrl } from "@/lib/seo"
import { compareHref, COMPARED_ON, RIVALS } from "@/lib/compare"
import { SITE_LINKS } from "@/lib/site-chrome"
import { STYLE_PAGES, styleHref } from "@/lib/style-pages"

/**
 * The sitemap, derived from the same list the nav and the footer render.
 *
 * A second literal of routes here is the obvious way to write this and the
 * wrong one: a page added to the bar and forgotten in the sitemap is a page
 * Google is never told about, and nothing fails: the sitemap stays valid,
 * just short. Reading `SITE_LINKS` makes that impossible, and is why each
 * entry carries its own `priority`.
 *
 * `lastModified` is build time for every URL. That is honest for a site whose
 * content is files on disk: the pages genuinely change when it is rebuilt.
 * Per-page timestamps would be more precise-looking and less true, and a
 * `lastmod` that moves without the content moving is one crawlers learn to
 * ignore.
 *
 * Nothing here reads a request-time API, so Next prerenders this at build
 * rather than regenerating it per crawl.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date()

  const pages = SITE_LINKS.filter((link) => link.sitemap !== false).map(
    (link) => ({
      url: absoluteUrl(link.href),
      lastModified,
      // Both of these are hints. Google ignores them; Bing and smaller crawlers
      // read them. Never treat either as a lever on ranking.
      // The browser is the one page that changes whenever an icon is drawn.
      changeFrequency:
        link.href === "/icons" ? ("weekly" as const) : ("monthly" as const),
      priority: link.priority,
    })
  )

  /*
    The icon pages, read off disk rather than listed.

    They are the one set of URLs that cannot come from `SITE_LINKS`: they are
    not in the nav and never will be, since a bar with 414 entries in it is not
    a bar. The same argument that makes `SITE_LINKS` the source for everything
    else applies here anyway — the list has to be derived, not typed, or it goes
    stale the first time an icon is drawn or renamed. `loadIcons` is the same
    read the route's `generateStaticParams` does, so the sitemap and the
    generated pages cannot disagree about which icons exist.

    Each one's `lastModified` is its drawing's own commit date, not build time.
    For the pages above, build time is honest: they genuinely change when the
    site is rebuilt. An icon page is the opposite case — it is about one file
    that has a real history, and git already knows when that file last moved.

    Priority sits under every hand-written page. These are leaves: real content,
    worth indexing, and not what anyone should land on first for the set's name.
  */
  const all = await loadIcons()
  const icons = all.map((icon) => ({
    url: absoluteUrl(iconHref(icon.name)),
    lastModified: icon.history ? new Date(icon.history.updated) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    // The page's styles rows, rounded then sharp, as files image search can
    // index: the drawings themselves are inline SVG, which it cannot
    // (`lib/icon-svg.ts`).
    images: [
      ...stylesOf(icon).map((style) =>
        absoluteUrl(iconSvgHref(icon.name, style))
      ),
      ...sharpStylesOf(icon).map((style) =>
        absoluteUrl(iconSvgHref(icon.name, style, "sharp"))
      ),
    ],
  }))

  /*
    The posts, which are the second set of URLs `SITE_LINKS` cannot carry: the
    bar links `/blog`, and what hangs under it is a list that grows without the
    bar changing. Same argument as the icon pages, one level shallower.

    `lastModified` is the post's own `updated` field rather than build time,
    for the reason the icon pages take their drawing's commit date: these are
    documents with a real history, and a `lastmod` that moves every deploy
    without the text moving is one crawlers learn to ignore.

    Priority sits one step under `/blog` itself and level with the icon pages.
    A post is real content and worth indexing; the index is the page that
    should come up for the blog as a whole.
  */
  const posts = BLOG_POSTS.map((post) => ({
    url: absoluteUrl(postHref(post.slug)),
    lastModified: new Date(post.updated),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  /*
    The shelves, each at its own address. Derived like the icon pages, since a
    shelf opened in the taxonomy gets a page without a row anywhere else; the
    hub that lists them, `/categories`, is a `SITE_LINKS` row like any other
    hand-written page. Each is dated by its newest drawing, which is the only
    thing that changes what the page lists. Above the icon pages at 0.7: a
    shelf answers a broader search than any one drawing does.
  */
  const shelves = CATEGORY_PAGES.map((page) => ({
    page,
    icons: categoryIcons(page, all),
  })).filter((shelf) => shelf.icons.length > 0)
  const shelfDate = (list: typeof all) => {
    const updated = categoryUpdated(list)
    return updated ? new Date(updated) : lastModified
  }
  const categories = shelves.map((shelf) => ({
    url: absoluteUrl(categoryHref(shelf.page)),
    lastModified: shelfDate(shelf.icons),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  /* One page per set in `lib/compare.ts`; the hub is a `SITE_LINKS` row. */
  const comparisons = RIVALS.map((rival) => ({
    url: absoluteUrl(compareHref(rival)),
    lastModified: new Date(COMPARED_ON),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  /*
    The two styles with a page of their own (see `lib/style-pages.ts`). Each
    shows a count and a sample drawn from every shelf, so what changes it is
    any new drawing in the set: dated by the set's newest, and ranked with the
    shelves, since a style answers as broad a search as a shelf does.
  */
  const styles = STYLE_PAGES.map((page) => ({
    url: absoluteUrl(styleHref(page)),
    lastModified: shelfDate(all.filter((icon) => icon.art[page.style])),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  /*
    Pages 2 and on of the grid, which canonical to themselves (see
    `app/icons/page.tsx`). They are what links the icon pages past the first
    120 from the grid, so they are listed with the grid's own cadence. Page 1
    is `/icons`, already in `SITE_LINKS`.
  */
  const gridPages = Array.from(
    { length: gridPageCount(icons.length) - 1 },
    (_, i) => ({
      url: absoluteUrl(gridPageHref(i + 2)),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })
  )

  /*
    Pages 2 and on of the blog, on the same terms as the grid's: each
    canonicals to itself (see `app/blog/page.tsx`) and is what links the
    older posts from the index. Page 1 is `/blog`, already in `SITE_LINKS`.
  */
  const blogPages = Array.from({ length: blogPageCount() - 1 }, (_, i) => ({
    url: absoluteUrl(blogPageHref(i + 2)),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }))

  /*
    One page per release, dated by its tag: a release does not change after it
    is cut, so a `lastmod` of build time would be the kind crawlers ignore.
  */
  const releases = SET_RELEASES.map((release) => ({
    url: absoluteUrl(`/changelog/v${release.version}`),
    lastModified: new Date(release.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }))

  return [
    ...pages,
    ...categories,
    ...styles,
    ...comparisons,
    ...gridPages,
    ...blogPages,
    ...releases,
    ...posts,
    ...icons,
  ]
}
