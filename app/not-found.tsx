import Link from "next/link"

import { SkyGameLazy } from "@/components/sky-game-lazy"
import { Button } from "@/components/ui/button"

/**
 * The site's own 404, for every address that has no page.
 *
 * Next's built-in one had no way back into the set, and its own inline
 * black-on-white sat over whatever theme the layout had just applied, so in
 * dark mode a mistyped icon name was a white page. This one is drawn in the
 * site's tokens, under the root layout's theme and fonts, with a way back.
 *
 * **No site bar and no footer, and that is measured, not taste.** The root
 * not-found is not only served on a miss: the App Router serialises it into
 * every page's payload as the layout's fallback. With `SiteNav` and
 * `SiteFooter` in it, every page on the site grew by 8 to 10 KB (`/legal/terms`
 * by a fifth), and the nav's GitHub and icon-count reads ran once per page at
 * build, which took static generation from 8 s to 63 s. Measured on
 * 28 Sep 2026. Keep this small.
 *
 * The star game fills the rest of it, through `SkyGameLazy` and never directly:
 * the wrapper is all that lands in the other pages' payload, and the game is
 * fetched on a miss. The words and both links are in the HTML, so the page does
 * its job before the game arrives and without it.
 *
 * No `metadata` export either. `pageMetadata()` writes a canonical, and a
 * canonical is wrong on the one page that answers for every dead address. The
 * title falls back to the layout's `title.default`, which is there for exactly
 * a route that sets none. And nothing here may read cookies or headers: a
 * not-found that renders per request streams with a 200, a soft 404, which is
 * the failure `dynamicParams = false` on the icon pages exists to prevent.
 */
export default function NotFound() {
  return (
    <main className="relative min-h-svh flex-1 overflow-hidden bg-background dark:bg-black">
      <SkyGameLazy />
      {/* Under 470 the game never fits, so the words are in the middle from the
          start. Where it is closer than that, the game is what moves them. */}
      <div className="pointer-events-none relative flex justify-center px-6 pt-10 text-center short:pt-5 [@media(max-height:469px)]:min-h-svh [@media(max-height:469px)]:items-center [@media(max-height:469px)]:py-5">
        <div data-sky-clear className="flex max-w-md flex-col items-center">
          <h1 className="font-semibold tracking-tight">
            <span className="block text-5xl lg:text-6xl short:text-4xl">
              404
            </span>{" "}
            <span className="mt-1 block text-2xl short:mt-0 short:text-xl">
              Nothing drawn here
            </span>
          </h1>
          {/* Full ink, not the muted grey: there is dust moving behind it. */}
          <p className="mt-2 text-pretty short:mt-1">
            This address has no page.{" "}
            <span className="short:hidden">
              Join the stars to draw something, or find it in the set.
            </span>
          </p>
          <div className="pointer-events-auto mt-5 flex flex-wrap justify-center gap-2 short:mt-3">
            <Button render={<Link href="/icons" />} nativeButton={false}>
              Browse the icons
            </Button>
            <Button
              variant="secondary"
              render={<Link href="/" />}
              nativeButton={false}
            >
              Home
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
