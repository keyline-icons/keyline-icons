import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import {
  FigmaLogo,
  GitHubLogo,
  MakerMark,
  MakerSoon,
  XLogo,
} from "@/components/brand-logos"
import { Heart } from "@/components/icons"
import {
  LEGAL,
  MAKER_LABEL,
  MAKER_PROJECTS,
  SET_FIGMA_PROFILE_URL,
  SET_LICENSE_NAME,
  SET_REPO_URL,
  SET_SPONSOR_URL,
  SET_TITLE,
  SET_X_URL,
  SITE_FOOTER_COLUMNS,
  SITE_LEGAL_LINKS,
} from "@/lib/site-chrome"
import { STYLE_PAGES, styleHref } from "@/lib/style-pages"

/**
 * The two style pages, listed under Categories in the Product column.
 *
 * The footer is on every page, so this is the one link to them that every page
 * passes, with the search each one answers as its words. Until 17 Dec 2026 the
 * landing page and the 42 shelves were all that linked them.
 *
 * Not rows in `SITE_LINKS`, for the reason the shelves are not: the sitemap
 * derives them from `STYLE_PAGES`, dated by the newest drawing in the style,
 * and a row there would list them twice. No `/styles` hub either, while there
 * are two: a page of two links is thinner than the footer that already holds
 * them.
 */
const STYLE_LINKS = STYLE_PAGES.map((page) => ({
  href: styleHref(page),
  label: page.heading,
}))

const withStyleLinks = (links: readonly { href: string; label: string }[]) =>
  links.flatMap((link) =>
    link.href === "/categories" ? [link, ...STYLE_LINKS] : [link]
  )

/**
 * The set's own accounts, the fourth column.
 *
 * Every row carries a mark here, where the old single row drew marks for X and
 * Figma alone. The rule is now the column's rather than the name's: the two
 * columns that leave the site show whose site they open, the three above them
 * that stay are words. Sponsor is not a company, so it takes the set's own
 * heart rather than GitHub's mark a second time.
 *
 * Not rows in `SITE_LINKS`: that list is also the sitemap, which may only name
 * URLs on its own origin.
 */
const COMMUNITY: {
  href: string
  label: string
  Mark: (props: { className?: string }) => React.ReactElement
}[] = [
  { href: SET_REPO_URL, label: "GitHub", Mark: GitHubLogo },
  { href: SET_X_URL, label: "X", Mark: XLogo },
  // The profile, not `SET_FIGMA_URL`: this row says where the drawings come
  // from, and the published file is still empty.
  { href: SET_FIGMA_PROFILE_URL, label: "Figma", Mark: FigmaLogo },
  { href: SET_SPONSOR_URL, label: "Sponsor", Mark: Heart },
]

// `flex`, not `inline-flex`: inline, a row with a mark sits on the text's
// baseline and grows 3px, and the columns stop lining up row for row.
const LINK =
  "flex w-fit items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"

/** A heading and its list, named for screen readers by the heading. */
function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const id = `footer-${title.toLowerCase().replace(/\W+/g, "-")}`

  return (
    <div>
      {/*
        A paragraph rather than an `h2`: five headings at the foot of every
        page would sit in each page's outline beside its real sections.
      */}
      <p id={id} className="font-medium text-foreground">
        {title}
      </p>
      <ul aria-labelledby={id} className="mt-4 flex flex-col gap-3">
        {children}
      </ul>
    </div>
  )
}

/**
 * The page's bottom edge: the mark, every page in columns, and the small print.
 *
 * It was one row of fourteen links set against the notice, with the legal links
 * and the maker's projects in two more rows of their own. That read as four
 * unrelated lines, and every page added moved the width at which the row
 * wrapped. Headed columns take a new page as one more line in its column, and
 * the small print is one line under all of it.
 *
 * Built from primitives: shadcn/ui has no footer, and `npx shadcn add` for one
 * pulls a third-party registry's house style into a site that has its own.
 *
 * A server component: nothing here reacts, and the year comes from the server.
 * Prerendered routes bake their build year, which holds while the site is
 * deployed more than once a year.
 *
 * `prefetch={false}` on every internal link. Next fetches a route when its link
 * enters the viewport, and a footer enters it on the way down every page, so
 * these were fetched for readers who scrolled past them: nine of the landing
 * page's thirteen route fetches per view, measured, on a plan that meters
 * requests. The bar keeps its prefetch; those are the links people navigate by.
 */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    // `mt-auto` against the layout's `min-h-svh` column: the gap above the
    // footer is padding, so a short page pushes it to the bottom of the window.
    // No sponsor block: it lives on `app/page.tsx` alone, where the case for
    // keeping the set free belongs. Repeated on every page it became furniture.
    <footer className="mt-auto pt-20 lg:pt-28">
      {/* The page container exactly, or it drifts from the content past 1440px. */}
      <div className="mx-auto w-full max-w-360 px-6 lg:px-8">
        {/*
          The mark beside the columns from `xl`, above them below it. At `lg`
          five columns leave the mark under 100px; at `xl` it has about 330.
        */}
        <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-16">
          <div className="max-w-xs">
            <Link
              href="/"
              prefetch={false}
              className="flex w-fit items-center gap-2"
            >
              <BrandMark className="size-6" />
              <span className="text-base font-medium tracking-tight">
                {SET_TITLE}
              </span>
            </Link>
            {/*
              The site's one phrase for what the set offers, spelled as in
              `SITE_DESCRIPTION` and the hero. No count: the footer is on every
              page, and a figure here would be one more place to go stale.
            */}
            <p className="mt-3 text-sm text-muted-foreground">
              Free icons built for shadcn/ui, in stroke, two-tone, duotone and
              fill, rounded or sharp.
            </p>
          </div>

          {/*
            Two columns on a phone, three from `sm`, all five from `lg`. Each
            column's width is its longest line, so the gap is what spaces them.
          */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 text-sm sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-12"
          >
            {SITE_FOOTER_COLUMNS.map((column) => (
              <FooterColumn key={column.title} title={column.title}>
                {withStyleLinks(column.links).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </FooterColumn>
            ))}

            <FooterColumn title="Community">
              {COMMUNITY.map(({ href, label, Mark }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    <Mark className="size-4" />
                    {label}
                    <span className="sr-only">{" (opens in a new tab)"}</span>
                  </a>
                </li>
              ))}
            </FooterColumn>

            {/*
              The maker's other projects. The heading says whose they are, so
              the column cannot be read as sponsors.
            */}
            <FooterColumn title={MAKER_LABEL}>
              {MAKER_PROJECTS.map((project) => (
                <li key={project.id}>
                  {project.soon ? (
                    // Not open yet: the name holds its place, with no link.
                    <span
                      aria-disabled="true"
                      className="flex w-fit items-center gap-2 text-muted-foreground/70"
                    >
                      <MakerMark project={project} className="size-4" />
                      {project.name}
                      <MakerSoon />
                    </span>
                  ) : (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener"
                      className={LINK}
                    >
                      <MakerMark project={project} className="size-4" />
                      {project.name}
                      <span className="sr-only">{" (opens in a new tab)"}</span>
                    </a>
                  )}
                </li>
              ))}
            </FooterColumn>
          </nav>
        </div>

        {/*
          The small print, one line under everything: the notice on the left,
          the three legal pages it belongs with on the right. A hairline above
          it, and only there, so the columns and the small print read as two
          things rather than one block.
        */}
        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 pb-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          {/*
            © with MIT is not a contradiction: MIT requires the notice, and the
            holder grants permission by keeping copyright. The ™ stays because
            MIT grants rights in the code and none in the name. The licence
            links to `/legal/license`, which says the drawings are covered too
            and links on to the canonical text; `SET_LICENSE_URL` stays the
            JSON-LD's identifier.
          */}
          <p>
            © {year} {SET_TITLE}™. Free under the{" "}
            <Link
              href={LEGAL.license}
              prefetch={false}
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              {SET_LICENSE_NAME}
            </Link>
            .
          </p>

          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            {SITE_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
