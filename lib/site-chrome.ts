/**
 * The site bar's height, in px.
 *
 * The bar is `fixed`, so nothing below it reserves its space and several places
 * have to know how tall it is: the spacer that holds the page down, the scroll
 * target when a page turns, and the category rail's sticky offset. They were
 * three separate numbers and drifted every time the bar changed shape.
 *
 * It is a constant rather than a measurement because the bar is sized by its
 * contents — 12px of rail padding around a 44px panel — and reading that back
 * at runtime would mean laying out before anything could position against it.
 * Change the bar's padding or its controls' height and this moves with them.
 */
export const NAV_HEIGHT = 68

/**
 * The bar below `lg`, where its padding tightens to 4px (`py-1 lg:py-3` in
 * `site-nav-bar.tsx`): 4 + 44 + 4. The spacer under the bar (`h-13 lg:h-17`),
 * the browser's sticky Browse row and both of its scroll targets read this
 * height on narrow screens; change the collapsed padding and all of them move
 * through these two numbers.
 */
export const NAV_HEIGHT_NARROW = 52

/**
 * A reading column with a rail in its left margin: the changelog's release
 * ticks and the install page's contents.
 *
 * Below `xl` it is the plain column, `max-w-3xl`, and the rail is not drawn.
 * From `xl` the `main` takes the site container's own box, `max-w-360` and
 * `px-8`, the one the bar and the footer are laid in, and splits it into three
 * tracks. The middle one is 44rem, the column's 768 less its 64 of padding, so
 * the text stands exactly where it stood; the left one runs from the
 * container's edge to the column, and the rail fills it.
 *
 * The rail used to be absolute, `w-64`, hung off the column's left edge. That
 * met the container's edge at exactly 1280 and drifted inward from there, so
 * on a wide screen it floated in the margin under nothing (Zafar, 24 Sep
 * 2026: "align with the container size here and changelog"). A grid track
 * lines it up with the logo in the bar at every width without measuring the
 * window, which `100vw` would, scrollbar and all.
 *
 * The header and the body take the middle track; the rail takes the left one
 * in the body's row, so it starts at the first entry rather than beside the
 * page's heading, and as a grid item it stretches to the body's height, which
 * is what gives the sticky list inside it the whole page to stick for.
 */
export const RAIL_PAGE =
  "mx-auto w-full max-w-3xl px-6 pb-16 lg:px-8 xl:grid xl:max-w-360 xl:grid-cols-[minmax(0,1fr)_44rem_minmax(0,1fr)]"
/** The header and the body of a `RAIL_PAGE`. */
export const RAIL_COLUMN = "min-w-0 xl:col-start-2"
/** The rail of a `RAIL_PAGE`, beside the body. `pe-6` is its gap to the text. */
export const RAIL_ASIDE = "hidden pe-6 xl:col-start-1 xl:row-start-2 xl:block"

/**
 * What the set is called.
 *
 * One constant because the name is rendered in five places — the nav's brand,
 * the hero's heading, and three route titles — and a rename that misses one of
 * them is the kind of thing nobody notices until it is on a screenshot.
 *
 * "Shadcn Icons" read as first-party rather than as compatible: it says whose
 * icons these are, not what they are for. The relationship belongs in the
 * tagline, where it can be stated exactly and claims nothing.
 *
 * Changing it here changes the whole site, and only the site. The GitHub repo,
 * the local folder and the Figma file were renamed separately, by hand — this
 * constant cannot reach any of them, so a future rename is four jobs and not
 * one.
 *
 * `SETTINGS_COOKIE` deliberately still carries the old name. See there.
 */
export const SET_NAME = "Keyline"

/** The full mark: the name plus the noun. */
export const SET_TITLE = `${SET_NAME} Icons`

/**
 * The blog's address and its one-sentence description, for the index page and
 * for the `Blog` node in its structured data.
 *
 * Here rather than in `lib/blog.ts`, and the reason is bytes. `lib/seo.ts`
 * needs both, and `lib/seo.ts` is imported by the share dialog, a client
 * component in the site bar. While these lived in `lib/blog.ts`, that
 * two-string import pulled the blog module into every page's client bundle,
 * and with it `lib/icon-history.json`: 853 KB of generated git history, seven
 * copies under seven chunk names, measured on 28 Sep 2026. This file imports
 * nothing, which is what makes it the safe home for anything a client
 * component can reach. `lib/blog.ts` re-exports both, so its callers did not
 * move.
 */
export const BLOG_SEGMENT = "/blog"

export const BLOG_DESCRIPTION =
  `How ${SET_TITLE} gets drawn: what shipped in each update, why a drawing ` +
  `was redrawn, the faults that show at eight times size, and guides to the set.`

/** What the set is for, stated so it claims compatibility and nothing more. */
export const SET_TAGLINE = "Built for shadcn/ui"

/**
 * The licence, named in one place because three of them have to agree.
 *
 * The footer states it, the homepage's structured data declares it, and the
 * search copy calls the set "free" on the strength of it. That last one is the
 * reason this is a constant and not a string in a footer: "free" is a claim,
 * and a claim needs something behind it. Before the `LICENSE` file existed the
 * footer read "All rights reserved", which is the opposite of what the meta
 * description would have been promising.
 *
 * Change the licence and the whole chain has to move together, including the
 * word "free" in `lib/seo.ts` and on the social card.
 */
/**
 * The short identifier, for compounds and for the social card.
 *
 * Kept separate from `SET_LICENSE_NAME` because the two do different jobs and
 * one string cannot do both: this one has to read correctly inside
 * "MIT-licensed", where the full name would give "MIT License-licensed".
 */
export const SET_LICENSE = "MIT"

/** The proper noun, for prose and for the footer's link text. */
export const SET_LICENSE_NAME = `${SET_LICENSE} License`

/**
 * Where the licence is defined. Read by the footer link and by the JSON-LD.
 *
 * Points at the canonical text rather than at this repo's own `LICENSE`, which
 * would be the more useful destination for a person: it is the actual grant,
 * with the year in it. `LICENSE` is still in the repo for anyone who clones it,
 * and `SET_REPO_URL` now links it from the same footer.
 *
 * **This is the identifier, not the reading.** It is what `license` in the
 * JSON-LD has to be, because a machine matching licences matches on that URL
 * and not on a page of ours explaining one. People go to `LEGAL.license`
 * instead, which prints the same text with the part nobody can read out of it:
 * that the drawings are covered as well as the code, and that the name is not.
 * The footer link moved there for that reason; this constant did not move with
 * it, and the two are not interchangeable.
 */
export const SET_LICENSE_URL = "https://opensource.org/licenses/MIT"

/**
 * The public repo. Read by the footer.
 *
 * This was deliberately absent, on the grounds that a repo link puts the
 * author's GitHub handle on every page of the site. Moving the project to the
 * `keyline-icons` organisation removed the objection rather than answering it:
 * the URL now carries the project's name and no personal handle at all.
 *
 * Worth having back. It is the evidence behind the word "free" in the search
 * copy and on the card, better evidence than the canonical licence text, and
 * for an open-source set it is the one destination a visitor is most likely to
 * be looking for.
 *
 * `owner/repo` is the constant and the URL is built from it, because two very
 * different things need the same pair of names now: this link and the API path
 * `lib/github.ts` calls for the star count. Written out twice, they are free to
 * drift, and the failure that produces is a counter quietly reporting a
 * different repository than the link beside it opens.
 */
export const SET_REPO_SLUG = "keyline-icons/keyline-icons"

export const SET_REPO_URL = `https://github.com/${SET_REPO_SLUG}`

/** The npm scope's page, which lists the React, CLI and MCP packages together. */
export const SET_NPM_URL = "https://www.npmjs.com/org/keyline-icons"

/**
 * The repo's issue tracker, which is the whole of the site's contact address.
 *
 * There is no support inbox and no contact form, and the legal pages name this
 * rather than printing a mailbox: a set with one maintainer and no company
 * behind it is reachable where the work is, and an address on the page is an
 * address in every scraper's list within a week.
 *
 * It is a *public* tracker, which is the one thing that has to travel with the
 * link. `/legal/privacy` says so where it asks people not to put personal
 * details in one.
 */
export const SET_ISSUES_URL = `${SET_REPO_URL}/issues`

/**
 * Where "request an icon" goes, from the grid's no-results state.
 *
 * A search that found nothing is the one moment the set's gaps are visible to
 * the person who cares, so it is the moment to ask — and an issue is where a
 * request survives long enough to be drawn, unlike a reply in a timeline.
 */
export const SET_REQUEST_URL = `${SET_ISSUES_URL}/new`

/*
  `SET_FEATURED_URL` lived here and pointed at a `featured_example.yml` issue
  form. Both are gone: the showcase takes submissions as public posts on X now,
  through `featuredIntent` below, and an issue template nothing links to is a
  path that rots unwatched.
*/

/**
 * The set's own X account: the bar, the footer, the empty search and the
 * mention in a showcase post.
 *
 * This was the author's personal handle until December 2026, because the set
 * had no account. It has one now, so the link matches `SET_REPO_URL`, which is
 * the organisation's for the same reason.
 */
export const SET_X_HANDLE = "keylineicons"

export const SET_X_URL = `https://x.com/${SET_X_HANDLE}`

/**
 * The author's own X account, for the one place that names the person.
 *
 * `/custom` puts a face and a name beside the price, and a name that opened the
 * set's account would not show a buyer who they are hiring.
 */
export const MAKER_X_URL = "https://x.com/zafarlab"

/**
 * What "post a screenshot" prefills, and the composer it opens.
 *
 * **The set is named before the handle.** The first version prefilled "Built
 * with @iszafar92", which says the wrong thing in the wrong order: read plainly
 * it credits a person for the reader's own work, and it never mentions the
 * library at all. The sentence has to carry the set's name, and the mention is
 * there to reach whoever curates, which is a separate job.
 *
 * **There is more than one of them.** A single prefill means every submission
 * on X arrives worded identically, which reads as a bot the tenth time someone
 * sees it and gives the maker nothing of their own to say. One is picked when
 * the button is clicked, so two people who post on the same day do not post the
 * same sentence.
 *
 * Each is a short, finishable opener rather than a finished post. A prefilled
 * paragraph in someone else's voice is the thing people select and delete; a
 * half-sentence is the thing they add to. The trailing space is deliberate: the
 * cursor lands after it, ready to keep typing.
 *
 * `intent/post` rather than the older `intent/tweet`, which still resolves but
 * redirects. Nothing here can tell whether it still will.
 *
 * The submission path is a public post rather than an issue because the people
 * with a screenshot worth showing are on X and not all of them have a GitHub
 * account, which was a real barrier on a page whose entire job is to be easy to
 * get into. What it costs is the explicit rights checkbox the issue form
 * carried. A public post tagging the account is weaker consent than a ticked
 * box, so the page says plainly that posting is what grants it, and every card
 * links back to the post it came from.
 */
export const SET_FEATURED_MESSAGES = [
  `Built with ${SET_TITLE}`,
  `Shipped this with ${SET_TITLE}`,
  `Redrew our UI with ${SET_TITLE}`,
  `Every glyph here is ${SET_TITLE}`,
  `New screens, drawn with ${SET_TITLE}`,
  `Swapped our icon set for ${SET_TITLE}`,
] as const

/** One opener, wrapped in the composer URL that carries the mention. */
export const featuredIntent = (message: string) =>
  `https://x.com/intent/post?text=${encodeURIComponent(
    `${message} @${SET_X_HANDLE} `
  )}`

/**
 * Where the Figma button on an icon page goes.
 *
 * **The published Community file.** This stood at `@keylineicons`, the team
 * profile, for as long as the file was unpublished: a visitor clicking it from
 * `bell-x` landed on a profile with nothing on it. That was the one link on the
 * site knowingly ahead of reality, carried on the basis that publishing was
 * days away rather than months, and it now points at the file it was promising.
 *
 * The profile is still linked, from the bar and the footer, through
 * `SET_FIGMA_PROFILE_URL`. The two are different claims: this one is where the
 * set can be opened, that one is where the work comes from.
 *
 * Empty disables it. Everything that renders the button is gated on this being
 * a non-empty string rather than on a guess, because a dead "Open in Figma" on
 * 503 pages costs the click and the trust, and it is the kind of link nobody
 * re-tests once shipped.
 *
 * One link, not one per icon: a deep link into a Figma node needs that node's
 * id, and nothing in this repo records them. `pipeline/check-figma.mjs` reads
 * the file through the plugin API rather than storing a map of ids, so a
 * per-icon Figma URL would have to be generated first.
 */
export const SET_FIGMA_URL =
  "https://www.figma.com/community/file/1672255957017818239/keyline-icons"

/**
 * The Community plugin, which is the third Figma link on this site and the only
 * one that is not a place to look at the set.
 *
 * The three are worth keeping straight, because they answer three questions:
 * `SET_FIGMA_URL` is where the set can be opened, `SET_FIGMA_PROFILE_URL` is
 * who made it, and this one is how an icon gets onto a canvas without opening
 * either. A reader who wants an icon in the file they already have open wants
 * this one, and until it was published there was nothing on the site to give
 * them.
 *
 * **It updates on a different clock from everything else here.** The plugin
 * fetches `packages/figma-plugin/icons.json` from `@main` on jsDelivr rather
 * than bundling it, so what it serves is whatever `main` holds, while the site
 * renders whatever the deployed commit holds. The two agree in the normal case
 * and diverge for as long as a branch is unmerged, which is why nothing on this
 * site should ever quote a count *for the plugin*: it can only quote its own.
 *
 * Gated on being non-empty like the other two, for the reason `SET_FIGMA_URL`
 * gives.
 */
export const SET_FIGMA_PLUGIN_URL =
  "https://www.figma.com/community/plugin/1672557050316875938/keyline-icons"

/**
 * The set's Figma Community profile, linked from the bar and the footer.
 *
 * Deliberately not `SET_FIGMA_URL`. That constant means one specific thing, the
 * published Community file, and the icon page's "Open in Figma" button reads it
 * on that understanding.
 *
 * A profile is a different claim and belongs beside X and GitHub: it is where
 * the work comes from, not where the set can be opened. Both now resolve, so
 * the split is no longer about one of them being empty. The bar and the footer
 * keep pointing here because a row of publisher links is a row of publishers,
 * and someone following the Figma logo out of the chrome is asking who made
 * this rather than asking to open one file.
 *
 * `@keylineicons` is a team Community profile rather than the author's personal
 * one, which is the same choice the GitHub organisation and the npm scope make:
 * the publisher is the project. Figma has no way to move a published resource
 * between profiles, so this had to be settled before anything was published
 * rather than after.
 */
export const SET_FIGMA_PROFILE_URL = "https://www.figma.com/@keylineicons"

/**
 * The set's paper.design files, in the order a reader should meet them.
 *
 * **Two files, because one cannot hold the set.** Paper has a ceiling on a
 * whole file, not on a page: on 10 Sep 2026 the Changelog page alone crossed it
 * and every call against the *other* page came back prefixed with "Your file is
 * too large. Further changes will result in data loss. Please start a new
 * file.", reads included, and a full re-import cost the Actions board half its
 * drawings. Adding a page buys nothing; a second file is the only answer Paper
 * itself offers. The first file keeps the Catalog surface and the Changelog, so
 * it stays the one the legal pages and the footer mean by "the Paper file".
 *
 * **`from` is the first category shelf the file holds**, alphabetically, and a
 * board belongs to the last file whose `from` it sorts at or after. A rule
 * rather than a list of boards, so a category added later files itself instead
 * of falling through every file and landing nowhere. The cut is at Layout
 * because that is where the sheets' bytes halve, 1,648KB against 1,508KB, not
 * because the two halves hold the same number of shelves.
 *
 * Only working links while the files stay shared, and nothing here can tell
 * whether they are — Paper's sharing is not visible to the repository, so these
 * are the links on the site whose targets have to be re-tested by opening them.
 *
 * One link per file, not one per icon, for the same reason the Figma constant
 * gives: a deep link needs a node id, and nothing records them. The icon page
 * does resolve which of the two to open, from the drawing's own category —
 * see `lib/paper-files.ts`.
 */
export const SET_PAPER_FILES = [
  {
    url: "https://app.paper.design/file/01M0C1A8JM2Q96K8FTA6RS7WCX",
    from: "Actions",
  },
  {
    url: "https://app.paper.design/file/01M25VJFJPJVBVV1AEK9B9KNHP",
    from: "Layout",
  },
] as const

/**
 * The file meant by "the paper.design file" where only one can be named: the
 * legal pages, the footer, and anything else that links to the set as a whole.
 *
 * It is the first file rather than an arbitrary one because that is the file
 * holding the Catalog surface and the Changelog, which is what someone
 * following a bare link is looking for.
 */
export const SET_PAPER_URL = SET_PAPER_FILES[0].url

/**
 * Where the bar's primary button goes.
 *
 * It used to be "Get started", pointing at the icon grid one scroll below it,
 * which spent the loudest control on the page sending people somewhere they
 * had already arrived. Sponsorship is the one thing the site asks for and
 * cannot get any other way, so it takes the slot.
 *
 * The org's Sponsors page, matching `SET_REPO_URL`. GitHub answers this URL
 * with a 404 until Sponsors is enabled on the account, and nothing here can
 * detect that, so enabling it is a manual step that belongs with publishing
 * the repo.
 */
export const SET_SPONSOR_URL = "https://github.com/sponsors/keyline-icons"

/**
 * What the maker's other work is called, in the bar's menu, the footer and the
 * landing page's section, which is why it is one string.
 *
 * "The maker" rather than a name, for the reason `SET_TITLE` holds the
 * copyright: the author does not want their legal name on the page. And not
 * "Sponsors" or "Partners", the labels a row of other companies' marks usually
 * wears. Nobody paid for these places. They are projects the person drawing the
 * set owns or works on, and the heading has to say so before a reader assumes
 * the other thing.
 */
export const MAKER_LABEL = "More from the maker"

/**
 * The maker's other projects, in the order every surface lists them.
 *
 * Not rows in `SITE_LINKS`, for the reason the footer's outbound links are
 * not: that list is also the sitemap, and a sitemap may only name its own
 * origin.
 *
 * One list for every place that renders it, so a project added here reaches the
 * bar's menu, the phone menu, the footer and the landing page in one edit. Two
 * pictures go with it, both filed under `id`: its mark in `MAKER_LOGOS`
 * (`components/brand-logos.tsx`) and its social card in `MAKER_COVERS`
 * (`lib/maker-covers.ts`). A row missing either still renders, by name alone or
 * without a picture, so the edits can land in any order without breaking a
 * page.
 */
export type MakerProject = {
  /** The key its mark is filed under in `MAKER_LOGOS`. */
  id: string
  name: string
  /** The project's front page, which the footer's row of names links to. */
  href: string
  /**
   * The page the landing card and the bar's menus open, when one page suits a
   * reader who came for icons better than the front page does. Without it they
   * open `href`.
   */
  page?: string
  /** One line on what it is, for the bar's menu and the landing page's cards. */
  description: string
  /**
   * Listed but not open yet: every surface draws it muted, with no link and
   * "Coming soon" where its address or arrow would be. For a project whose
   * site is not up, so the place is held without sending anyone to an error.
   */
  soon?: boolean
}

/**
 * Overflow's isometric page, tagged with the place on this site that linked to
 * it, so Overflow's own counts can tell the cards and menus from the grid's
 * empty state. The tag names a place, never the reader or what they searched.
 *
 * The isometric page rather than the front page: someone here already has
 * icons, and illustrations are the thing this set does not draw. `www` and the
 * trailing slash because that is the form the site serves without a redirect.
 */
export const overflowIsometric = (place: "maker" | "no-results") =>
  `https://www.overflow.design/isometric/?utm_source=keylineicons&utm_medium=site&utm_campaign=${place}`

export const MAKER_PROJECTS: readonly MakerProject[] = [
  {
    id: "overflow",
    name: "Overflow Design",
    href: "https://www.overflow.design",
    page: overflowIsometric("maker"),
    description:
      "Isometric illustrations, 3D and diagrams for websites and apps",
  },
  {
    id: "preline",
    name: "Preline UI",
    href: "https://preline.co",
    description:
      "Open-source Tailwind CSS components, with Pro blocks and templates",
  },
  {
    id: "cilo",
    // Lower case, as cilo writes its own name.
    name: "cilo",
    href: "https://cilo.sh",
    description:
      "Free components for your agent, built on shadcn under the MIT license",
  },
]

/** A project's address as a reader would type it: no scheme, no `www.`. */
export const makerHost = (project: MakerProject) =>
  new URL(project.href).host.replace(/^www\./, "")

/**
 * Who holds the copyright: the project, deliberately.
 *
 * `SET_TITLE` serves as the holder in both places that name one, the footer
 * notice and `LICENSE`, so the two agree. Naming the author personally would
 * be the more conventional choice for MIT, and it was briefly what this said,
 * but the author does not want their legal name in the repo or on the page.
 * Projects as copyright holders are common enough in practice that this costs
 * nothing worth having.
 *
 * If a company or a person ever needs to be named, change `LICENSE` and this
 * line together. A footer asserting a different holder than the licence file
 * is the kind of contradiction that only matters on the day it matters.
 *
 * The ™ stays on the name regardless. MIT grants rights in the code; it grants
 * nothing in what the set is called.
 */

/**
 * The three legal routes.
 *
 * Named here rather than typed at each call site because four things point at
 * them: `SITE_LINKS` below, each page's own `pageMetadata` and `LegalPage`, the
 * footer's licence link, and the cross-links the pages draw to each other. A
 * path written five times is a path that gets renamed four times.
 *
 * Under one folder rather than at the root. They are the only pages on the site
 * nobody arrives at on purpose, and grouping them says that in the URL: `/terms`
 * beside `/icons` and `/install` reads as a fourth thing the site does.
 */
export const LEGAL = {
  terms: "/legal/terms",
  privacy: "/legal/privacy",
  license: "/legal/license",
} as const

/**
 * Every destination on the site, in bar order.
 *
 * The bar and the footer both render this list. They were two literals for a
 * while, which is one list too many: a page added to the top of the site is
 * exactly the kind of change that lands in the bar and is forgotten at the
 * bottom, where nobody looks until the sitemap disagrees with the nav.
 *
 * `app/sitemap.ts` now reads it too, which closes that last gap: the sitemap
 * can no longer disagree with the nav because it is the same list. That is why
 * each entry carries its own `priority`: a route's weight in search is a fact
 * about the route, and the alternative is a second list of paths in the
 * sitemap that has to be kept in step by hand.
 *
 * A route that should stay out of search sets `sitemap: false` here *and*
 * `robots: { index: false }` in its own metadata. The two are not
 * interchangeable: leaving a page out of the sitemap hides it from a crawler
 * that was told where to look, but says nothing to one that arrives by link.
 */
/**
 * The footer's columns of this site's own pages, in the order it prints them.
 * The two after them, the set's accounts and the maker's projects, come from
 * their own lists in the footer, because a sitemap may only name this origin.
 */
export const FOOTER_COLUMNS = ["Product", "Examples", "Resources"] as const

export type FooterColumn = (typeof FOOTER_COLUMNS)[number]

export type SiteLink = {
  href: string
  label: string
  /**
   * A shorter name for the bar, where every other label is one word. The
   * footer and the phone menu read `label`, and have the room for it.
   */
  barLabel?: string
  /**
   * The sitemap's `<priority>`. Relative weight within this site only. It says
   * nothing about how this site ranks against another, and Google largely
   * ignores it. Set anyway because other crawlers read it and it costs nothing.
   */
  priority: number
  /** Set `false` to keep a linked route out of the sitemap. Omit otherwise. */
  sitemap?: false
  /**
   * Set `false` to keep a route out of the bar and the phone menu. Omit
   * otherwise.
   *
   * The three legal routes use it for the obvious reason: nobody navigates to a
   * privacy policy from a bar, and three more entries would push the pages
   * people came for off a phone's menu. They are linked from the footer, which
   * is where small print is looked for.
   *
   * `/` uses it too, and for a different reason: the bar already links home:
   * the brand at the left edge is the home link on every site anyone has used.
   * A "Home" row beside it would be a second control pointing at the same page,
   * which is the kind of thing that makes a bar longer without making it more
   * useful.
   *
   * It stays in `SITE_LINKS` regardless, because this list is also what
   * `app/sitemap.ts` reads, and a homepage missing from the sitemap is the one
   * omission that would be actively embarrassing. The footer leaves it out
   * of its columns for the bar's reason: its own mark is the way home.
   */
  bar?: false
  /**
   * The bar menu this route hangs under, if any. A route with no `group` is a
   * link in the bar; routes sharing one are gathered into a dropdown named by
   * it.
   *
   * Only the *bar* reads this. The footer sorts by `column` instead, and the
   * sitemap ignores both: how a route is presented has nothing to do with
   * whether it is indexed.
   */
  group?: string
  /**
   * The footer column this route is listed under. A route with none is not in
   * the columns: Home, whose link is the footer's own mark, and the legal
   * pages, which sit in the small print under them.
   */
  column?: FooterColumn
  /**
   * One line on what the page is, for the menu that shows it. Only routes in a
   * `group` need one — a bar link has its label and the page behind it.
   */
  description?: string
  /**
   * Set `true` for a legal page. Only the footer reads it, and only to put
   * these links in the small print beside the copyright rather than in the
   * columns that list the site.
   *
   * A flag rather than a second array, because the sitemap has to keep reading
   * one list: a legal page is exactly the kind of route that would be added to
   * a `LEGAL_LINKS` literal and never reach `app/sitemap.ts`, and nothing would
   * fail. The rest of the chrome ignores it.
   */
  legal?: true
}

export const SITE_LINKS: readonly SiteLink[] = [
  // The landing page. It is the set's own address and the first entry rather
  // than an afterthought at the end, because this list is read in order by the
  // footer and by the sitemap.
  //
  // For a while there was no such page: the browser moved off `/` and the
  // origin forwarded to it. `next.config.ts` records why the redirect went
  // away. `bar: false` because the brand mark is already the way home.
  { href: "/", label: "Home", priority: 1, bar: false },
  // The browser, and every icon's own page under it. It was `/` until the set
  // was gathered under one folder, and it keeps the weight it earned there:
  // still 1.0, because the grid is the page most visitors actually want, and
  // the landing page's job is to send them to it.
  { href: "/icons", label: "Icons", priority: 1, column: "Product" },
  // The shelves as pages (`lib/icon-categories.ts`). The footer only: the bar
  // already has Icons, and the grid's rail is where a shelf is picked. Each
  // shelf's own page is in the sitemap from `app/sitemap.ts`, which derives
  // them as it does the icon pages.
  {
    href: "/categories",
    label: "Categories",
    priority: 0.7,
    bar: false,
    column: "Product",
  },
  // The React package for someone still choosing, where `/install` is for
  // someone who has chosen. The footer only, like the shelves: the bar's
  // Install already takes a reader who wants the steps.
  {
    href: "/react-icons",
    label: "React icons",
    priority: 0.8,
    bar: false,
    column: "Product",
  },
  {
    href: "/react-native-icons",
    label: "React Native icons",
    priority: 0.8,
    bar: false,
    column: "Product",
  },
  // This set beside six others, for someone still choosing. The footer only;
  // the six pages under it are in the sitemap from `app/sitemap.ts`.
  {
    href: "/compare",
    label: "Compare",
    priority: 0.7,
    bar: false,
    column: "Product",
  },
  // Above the demos at 0.9: the demos show the set working, this one is the
  // page that tells someone how to use it, which is what most visitors arriving
  // from a search for "shadcn icons" actually came for.
  //
  // It lived at `/shadcn`, labelled "shadcn/ui", and both were too narrow for
  // what the page is. It covers copying an SVG, the React package, sizing,
  // stroke weight, migrating from another set and the three styles; shadcn/ui is the
  // context for that, not the subject. A keyword in the URL was also the wrong
  // side of the line the route policy draws: "shadcn icons" belongs to `/`, and
  // a second page carrying the term in its address is how two pages end up
  // competing for one query. `next.config.ts` redirects the old URL.
  { href: "/install", label: "Install", priority: 0.9, column: "Resources" },
  // The MCP server, which had no page at all until 20 Dec 2026. Beside Install
  // in the footer because it is another way in, and out of the bar because
  // most readers have no use for it.
  {
    href: "/mcp",
    label: "MCP server",
    priority: 0.8,
    bar: false,
    column: "Resources",
  },
  {
    href: "/cli",
    label: "Command line",
    priority: 0.8,
    bar: false,
    column: "Resources",
  },
  // The paid offer, drawn to order on the set's grid. Out of the bar and the
  // phone menu since 9 Dec 2026, at Zafar's word. The footer still lists it,
  // and the landing page, `/icons`, `/install` and an empty search link it.
  // It sat in the bar from 26 Oct as "Custom", right after Icons and Install.
  // The sitemap takes it at 0.5 with the changelog, a page with a query of its
  // own ("custom icon set") that no other page here answers.
  {
    href: "/custom",
    label: "Custom icons",
    priority: 0.5,
    bar: false,
    column: "Product",
  },
  // Both demos moved under one bar menu. Four links across the bar made the two
  // that are the same kind of thing look like two more places to go, and the
  // labels could not say what either page was: "Mobile" and "Dashboard" name a
  // screen size and a layout, not what is being shown. A menu has room for the
  // sentence that fixes that.
  //
  // Mobile first. This list is read in three places, so the order set here is
  // the order of the menu, the footer row and the sitemap at once.
  {
    href: "/demo/mobile",
    label: "Mobile",
    priority: 0.8,
    group: "Examples",
    description: "Phone screens, at the sizes icons ship in",
    column: "Examples",
  },
  {
    href: "/demo",
    label: "Dashboard",
    priority: 0.8,
    group: "Examples",
    description: "A full shadcn admin drawn with the set",
    column: "Examples",
  },
  // Real apps with the set's icons in place of their own, where the two demos
  // are apps made up for the purpose.
  {
    href: "/everyday-apps",
    label: "Everyday apps",
    priority: 0.8,
    group: "Examples",
    description: "YouTube, ChatGPT, Figma and more with the set's icons",
    column: "Examples",
  },
  // The community gallery, last in the menu the demos already share: all of
  // them answer "what does it look like in use", the demos with pages this
  // repo builds and this one with screenshots other people send in. Below the
  // demos at 0.7 because its content is theirs rather than ours, and the page
  // is only as good as what has been submitted.
  //
  // Labelled for what it is rather than for the folder it sits in: "Examples"
  // is the menu, and a row repeating the menu's own name says nothing about
  // which of the three it is.
  {
    href: "/examples",
    label: "Showcase",
    priority: 0.7,
    group: "Examples",
    description: "Interfaces built with the set, sent in by their makers",
    column: "Examples",
  },
  /*
    The writing about the set: one post per update, saying why rather than
    what.

    A bar link of its own rather than a row in a menu with the changelog. The
    two are about the same events and it is tempting to gather them under an
    "Updates" heading, but they are not two views of one thing: the changelog
    is generated and complete, these are written and selective, and a reader
    arriving from a search for "shadcn icons" has a use for one of them and not
    the other. A menu would put both behind a click to save one slot in a bar
    that has room.

    Above the changelog at 0.7, and above the icon pages: a post is the page
    most likely to be the answer to something typed into a search box that is
    not an icon's name, which is exactly what the icon pages cannot be.
  */
  { href: "/blog", label: "Blog", priority: 0.7, column: "Resources" },
  // What changed and when, off the same commit dates every icon page prints.
  //
  // Last, and lowest of the hand-written pages. It is worth indexing and worth
  // linking, and it is nobody's landing page: the searches it could take are
  // the set's own name and an icon's, and both are spoken for. Below the icon
  // pages at 0.6 for the same reason: a drawing is what someone came for, and
  // this is the page you read once you already have the set.
  {
    href: "/changelog",
    label: "Changelog",
    priority: 0.5,
    column: "Resources",
  },
  /*
    The legal pages, last and lowest.

    Indexed rather than hidden, which is the choice worth stating because the
    instinct is the other way. A licence page is genuinely searched for, by
    people deciding whether they may ship a set in a paid product, and it is one
    of the few pages here that answers a question `/icons` cannot. A privacy
    policy nobody can find is also worth less than one they can, since its
    entire job is to be checkable. So they carry `sitemap` and `robots` defaults
    like every other page, and take 0.3: real content, and never the answer to
    anything anyone types about icons.

    Terms first, then privacy, then the licence, which is the order they are
    read in and the order the footer prints them.
  */
  { href: LEGAL.terms, label: "Terms", priority: 0.3, bar: false, legal: true },
  {
    href: LEGAL.privacy,
    label: "Privacy",
    priority: 0.3,
    bar: false,
    legal: true,
  },
  {
    href: LEGAL.license,
    label: "License",
    priority: 0.3,
    bar: false,
    legal: true,
  },
]

/**
 * The footer's columns, each with its routes in `SITE_LINKS` order.
 *
 * The legal pages are not in one. Terms under a heading beside Dashboard and
 * Changelog offers a privacy policy as though it were somewhere to go next;
 * they sit in the small print under the copyright instead.
 */
export const SITE_FOOTER_COLUMNS = FOOTER_COLUMNS.map((title) => ({
  title,
  links: SITE_LINKS.filter((link) => link.column === title),
}))

/** The legal row, in the order `SITE_LINKS` declares them. */
export const SITE_LEGAL_LINKS = SITE_LINKS.filter((link) => link.legal)

/**
 * Every route the chrome offers: the whole list, minus what `bar: false` holds
 * back. The phone menu renders this flat, since it is the whole bar below `md`.
 */
export const SITE_NAV_LINKS = SITE_LINKS.filter((link) => link.bar !== false)

/** The bar's own reading of it: the plain links, then each menu. */
export const SITE_BAR_LINKS = SITE_NAV_LINKS.filter((link) => !link.group)

/**
 * Grouped routes, keyed by the menu they belong to, in the order they appear.
 *
 * A `Map` rather than an object so the menus come out in the order the list
 * declares them, which is the order the bar draws them in.
 */
export const SITE_BAR_MENUS = SITE_LINKS.reduce((menus, link) => {
  if (!link.group) return menus
  menus.set(link.group, [...(menus.get(link.group) ?? []), link])
  return menus
}, new Map<string, SiteLink[]>())

/**
 * The one link that counts as current: the longest whose path contains this
 * one.
 *
 * `/demo/mobile` sits under `/demo`, so a plain prefix test lights both at once
 * — the page looks like it is two places. Picking the most specific match keeps
 * a parent lit on its own deeper routes while a listed child takes precedence
 * over it. The `+ "/"` matters too: without it `/demo` also claims a
 * `/demonstration`.
 *
 * Lives here rather than in `site-nav.tsx` because the dashboard renders its
 * own chrome and needs the same answer. It was copied there first, and the copy
 * reintroduced the double-lit bug this function exists to fix.
 *
 * There was a branch here for `/`, which had to claim `/icons/<name>` by hand
 * because a prefix test on `/` matches every route on the site. Moving the
 * browser to `/icons` deleted it: an icon's page is now genuinely under the
 * link that owns it, so the same rule that keeps `/demo` lit on `/demo/mobile`
 * covers it, and one function does the whole bar.
 *
 * `/` is back in `SITE_LINKS` as the landing page, and it needs no branch of
 * its own: the prefix test appends a slash, so `/` only ever matches by the
 * equality test, and `//` matches nothing. The old bug came from testing
 * `startsWith(href)` without it.
 */
export function currentHref(pathname: string) {
  return SITE_LINKS.map((link) => link.href)
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0]
}
