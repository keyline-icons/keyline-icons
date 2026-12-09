import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import {
  FigmaLogo,
  MakerMark,
  MakerSoon,
  XLogo,
} from "@/components/brand-logos"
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
  SITE_FOOTER_LINKS,
  SITE_LEGAL_LINKS,
} from "@/lib/site-chrome"

/**
 * The destinations that leave the site, in the order the bar puts them.
 *
 * Written as a list because they differ only by a URL and a name; four copies
 * of the same anchor is four places to forget the `rel` or the new-tab warning.
 *
 * Two of them draw a mark instead of their name, and the rule is whether the
 * name survives being read on its own. "GitHub" and "Sponsor" do. "X" does not:
 * one letter in a row of words is a typo, not a company, which is the whole
 * reason that mark exists. Figma is a mark for the same reason the bar's are,
 * plus one of its own — five brand colours say "design file" at a glance in a
 * row that is otherwise all grey.
 *
 * A mark's name still goes to screen readers, so nothing is lost by dropping
 * the visible word.
 *
 * Not shared with the bar, which draws every one of these as a mark and spends
 * its primary button on the sponsor link. The shared part is the URLs, and
 * those already are shared.
 */
const OUTBOUND: {
  href: string
  label: string
  logo?: (props: { className?: string }) => React.ReactElement
}[] = [
  { href: SET_REPO_URL, label: "GitHub" },
  { href: SET_X_URL, label: "X", logo: XLogo },
  // The profile, not `SET_FIGMA_URL`. See the note on both constants: this row
  // says where the drawings come from, while that one is the published file and
  // is still empty.
  { href: SET_FIGMA_PROFILE_URL, label: "Figma", logo: FigmaLogo },
  { href: SET_SPONSOR_URL, label: "Sponsor" },
]

/**
 * The page's bottom edge: the mark, the same links the bar carries, and the
 * year.
 *
 * shadcn/ui has no footer — not a component and not a block — so this is built
 * out of the primitives rather than installed. That is worth saying here
 * because the obvious next move on any missing piece of chrome is `npx shadcn
 * add`, and for this one it silently pulls a third-party registry's house style
 * into a site that has its own.
 *
 * It is a server component: nothing here reacts, and the year comes from the
 * server so no client ever has to correct it. That also means the routes that
 * prerender bake their build year — right for as long as the site is deployed
 * more than once a year, which it is.
 *
 * No rules and no fill. The bar has the same nothing along its bottom edge: the
 * page is meant to run clean, and the space above the mark separates the footer
 * from the content by itself. Its box is the page
 * container repeated exactly — padding inside `max-w-360` — because anything
 * else drifts from the content above it past 1440px.
 */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    // `mt-auto` against the layout's `min-h-svh` column: the gap above the
    // footer is padding, so a short page pushes it to the bottom of the window
    // instead of leaving the rest of the viewport empty beneath it.
    <footer className="mt-auto pt-20 lg:pt-28">
      {/*
        No sponsor block here. It was rendered from the footer for a while,
        which put it on every page that has one, and that is the wrong shape for
        an ask: repeated at the foot of the browser, of `/install` and of all
        414 icon pages, it stops being a request and becomes furniture. It lives
        on `app/page.tsx` alone now — the page someone reads to decide what this
        set is, which is where the case for keeping it free belongs.

        The footer still carries a plain "Sponsor" link in the row below, which
        is the right weight for a link that has to be on every page.
      */}
      <div className="mx-auto w-full max-w-360 px-6 lg:px-8">
        {/*
          Side by side at `xl`, stacked below it, and the number is measured
          rather than picked: the row of links wants 781px and the notice
          opposite wants 284, so with the gap between them the pair needs about
          1160 before both fit on one line. It stood at `md`, which offered
          them 720 — the links wrapped to a second line that started under the
          middle of the row above it, and the notice broke "under the MIT
          License" onto its own line to make room for them.

          Stacked, each block gets the whole column and neither has to wrap at
          all. Add a link to `SITE_LINKS` and this threshold moves: `Blog` cost
          the row 53px on its own, which is what took the wrap from ugly to
          obvious.

          It moved to `2xl` on 9 Dec 2026, when `Categories` joined the row: at
          1280px the links then wrapped onto a second line beside the notice.
          Between `xl` and `2xl` the pair stacks, and the links, which go side
          by side at `xl` on their own, keep one line across the full column.
        */}
        <div className="flex flex-col gap-8 pb-6 2xl:flex-row 2xl:items-center 2xl:justify-between">
          {/*
            The mark and the year as one block, so the line reads as the
            wordmark's own small print rather than as a separate band.
          */}
          <div>
            {/* The bar's brand without its panel — same mark, same 24px, and
                the same destination: the landing page, now that `/` renders
                one rather than forwarding to the browser. */}
            <Link href="/" prefetch={false} className="flex items-center gap-2">
              <BrandMark className="size-6" />
              <span className="text-base font-medium tracking-tight">
                {SET_TITLE}
              </span>
            </Link>

            {/*
              "All rights reserved" was the line here, and it was the only
              legal statement on the site, which made "free icons" in the
              search copy a promise the page then contradicted in its own
              small print.

              A copyright notice is not in tension with MIT; MIT requires one.
              It works by the holder keeping copyright and granting permission,
              and its own text says the notice travels with every copy. So the
              © stays, the holder is the same name `LICENSE` carries, and the ™
              stays because MIT grants rights in the code and none in what the
              set is called.

              The licence links to `/legal/license` now, not to
              opensource.org. That is a reversal of what stood here, and the
              reason it stood here was sound as far as it went: the canonical
              text is the actual grant, and a page of ours describing one is
              not. What changed is that there is now a page carrying the grant
              *and* the two things the text cannot tell an icon set's reader,
              which are that the drawings are covered as well as the code and
              that the name is not. It links on to the canonical text itself.

              `SET_LICENSE_URL` did not move with it. The JSON-LD still declares
              that URL, because a consumer matching licences matches on the
              identifier rather than on our reading of it.
            */}
            <p className="mt-3 text-xs text-muted-foreground">
              © {year} {SET_TITLE}™. Free under the{" "}
              {/*
                A `Link`, and no new-tab warning, because this one no longer
                leaves the site. The outbound links in the row opposite still
                carry theirs, and still carry no arrow: every one of them
                leaves, so a glyph on all four marked nothing.
              */}
              <Link
                href={LEGAL.license}
                prefetch={false}
                className="underline underline-offset-2 transition-colors hover:text-foreground"
              >
                {SET_LICENSE_NAME}
              </Link>
              .
            </p>

            {/*
              The legal row, under the notice it belongs to rather than in the
              row of pages opposite. Same size as the notice, because that is
              what it is: three links of small print, read by the same person in
              the same moment, and one of them is the sentence directly above.

              `text-xs` and the same muted ink, so the block reads as one
              paragraph with links in it rather than as a second nav.
            */}
            <nav
              aria-label="Legal"
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
            >
              {SITE_LEGAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/*
            `prefetch={false}` on every internal link in this footer, including
            the mark and the licence link above.

            Next fetches a route as soon as its link enters the viewport, and a
            footer enters the viewport on the way to the bottom of every page.
            The nine addresses this component names were therefore being fetched
            for readers who had scrolled past them, not clicked one. Measured on
            the landing page: thirteen route fetches per view, nine of them from
            here, on a plan that meters requests rather than visitors.

            The bar keeps its prefetch. Those are the links people actually
            navigate with, and the instant transition there is worth what it
            costs. Nobody has ever felt the latency of a footer link.
          */}
          {/*
            Two groups rather than one wrapping row, and the split is the same
            one the bar draws with a hairline: pages on one side, the places
            that leave the site on the other.

            It was a single `flex-wrap` row, which is fine while it fits on one
            line and looks like a mistake the moment it does not — at 800px it
            broke after "Changelog" and left "Sponsor" alone on a second line.
            Twelve links want 781px and no arrangement of them fits a narrower
            column, so the wrap itself is not avoidable; where it falls is.
            Grouped, the break lands where the meaning already changes, and
            each group still wraps within itself on a phone.

            At `xl`, where the notice moves back alongside, the outer row
            rejoins the two at the same 24px the links inside them use, so the
            wide layout is exactly what it was.
          */}
          <nav
            aria-label="Footer"
            className="flex flex-col gap-4 text-sm xl:flex-row xl:items-center xl:gap-6"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {SITE_FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/*
                Deliberately not rows in `SITE_LINKS`. That list is also what
                `app/sitemap.ts` reads, and a sitemap is only allowed to name URLs
                on its own origin: adding the repo there would put a github.com
                entry in it and invalidate the file. External destinations belong
                in the markup that renders them.

                Plain anchors rather than `Link`s for the same reason, and the
                screen-reader warning matches the licence link above.

                The same three the bar carries, in the same order, because a
                footer that offers less than the chrome above it is the reason
                people scroll back up.
              */}
              {OUTBOUND.map(({ href, label, logo: Logo }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
                >
                  {/*
                    `size-4` against a 14px row: a mark reads at the size of the
                    words beside it rather than at their cap height, or it sits in
                    the line looking shrunken. The Figma mark is taller than it is
                    wide and keeps its aspect inside that box, so it comes out
                    narrower than the square, which is correct for the mark.
                  */}
                  {Logo ? <Logo className="size-4" /> : label}
                  {/*
                    The name a mark does not say out loud, plus the new-tab
                    warning both kinds need. Written as one string so the
                    accessible name cannot run its words together.
                  */}
                  <span className="sr-only">
                    {Logo
                      ? `${label} (opens in a new tab)`
                      : " (opens in a new tab)"}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        {/*
          The maker's other projects, as a credit under everything else: who
          made this, and what else they make, in the same small print. The
          label is the one ink-strength word, so the line cannot be read as
          more legal links.

          A row of its own, the container's full width, rather than a line
          under the notice. In that column it set the column's width, and a
          third name, cilo with its "Coming soon" tag, either widened it
          until the links opposite broke onto two lines each or wrapped onto
          a second line of its own. Here all three sit on one line.
        */}
        <nav
          aria-label={MAKER_LABEL}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-10 text-xs"
        >
          <span className="font-medium text-foreground">{MAKER_LABEL}</span>
          {MAKER_PROJECTS.map((project) =>
            // Not open yet: the name holds its place, with no link.
            project.soon ? (
              <span
                key={project.id}
                aria-disabled="true"
                className="inline-flex items-center gap-1.5 text-muted-foreground/70"
              >
                <MakerMark project={project} className="size-3.5" />
                {project.name}
                <MakerSoon />
              </span>
            ) : (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <MakerMark project={project} className="size-3.5" />
                {project.name}
                <span className="sr-only">{" (opens in a new tab)"}</span>
              </a>
            )
          )}
        </nav>
      </div>
    </footer>
  )
}
