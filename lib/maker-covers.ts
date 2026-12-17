import type { StaticImageData } from "next/image"

import cilo from "@/public/maker/cilo.png"
import overflow from "@/public/maker/overflow.jpg"
import preline from "@/public/maker/preline.png"

/**
 * Each of the maker's projects' own social card, for its card on the landing
 * page, filed under the project's `id` in `MAKER_PROJECTS`.
 *
 * The image each site already publishes as its `og:image`, not one drawn for
 * this page: it is the picture the project chose to be seen by, and the one a
 * link to it unfurls as anywhere else. When a project changes its card, copy
 * the new file over the old one here; the static import moves the hashed URL
 * with it.
 *
 * Copied rather than hot-linked, for the reason `lib/featured.ts` gives for
 * avatars: an image fetched from the other site is a `remotePatterns` host, a
 * request the privacy page would have to name, and a broken card the day that
 * site renames the file.
 *
 * Here rather than beside the list in `lib/site-chrome.ts`, which imports
 * nothing so that the client bar can read it, and only the landing page shows
 * pictures. A project with no entry here gets a card without one.
 *
 * Overflow's is the card of its isometric page, the page its link opens
 * (`page` in `MAKER_PROJECTS`), not the front page's: `/img/links/isometric.jpg`
 * on overflow.design, copied as the JPEG it publishes rather than re-encoded.
 * It was swapped on 17 Dec 2026 for the light card that page took on 14 Dec,
 * which replaced the dark one with the search bar.
 *
 * cilo's is the exception: it publishes no `og:image` yet, so its card is its
 * own landing page, the hero and the top of its component cards, captured at
 * 1200 by 630 from the live cilo.sh on 9 Dec 2026, a 960 wide window at 1.25
 * so the hero reads at card size (the first capture, 19 Nov,
 * came from its dev server before the site went up and showed a hero it has
 * since replaced). Replace it with cilo's own card when the site ships one.
 */
export const MAKER_COVERS: Partial<Record<string, StaticImageData>> = {
  overflow,
  preline,
  cilo,
}
