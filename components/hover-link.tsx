"use client"

import { useRef, useState, type ComponentProps } from "react"
import Link from "next/link"

/**
 * How long a pointer rests on a link before its page is asked for: longer than
 * a sweep across the grid spends on one tile, shorter than the pause before a
 * press.
 */
const REST_MS = 100

/**
 * A link that loads its page when someone reaches for it, rather than when it
 * scrolls into view.
 *
 * `Link` loads a page as soon as its link is on screen. That suits a menu and
 * not a page of icons: on 22 Dec 2026 a visit to `/icons/bell` loaded 18 other
 * icon pages, the icon's category and both style pages behind it, 399 KB for a
 * reader who opens one of them or none. Google's crawler loaded them too, and
 * fetched those copies more often than it read real pages.
 *
 * So the tiles are these, in a post as well as on the icon, category and style
 * pages, and so are the links to a category or a style, 35 to 106 KB each, and
 * to the homepage, which is 115: the logo loaded it behind every visit to every
 * other page. The package pages and the comparisons are too, since the homepage
 * lists all ten of them. The bar's menu keeps `Link`, being the few small pages
 * people do go to next, and the footer loads nothing ahead.
 *
 * `prefetch={false}` alone would stop that and move the wait to the click, up
 * to 0.7 seconds of it. A pointer rests on a tile before it presses and a tab
 * stop before Enter, so that is when the page is asked for. Touching a tile is
 * not enough: one sweep of the mouse across a category page crossed eight, and
 * loaded all eight. A press sooner than that opens the page as any link does.
 *
 * `null` is the router's ordinary prefetch, and a page it already holds is not
 * fetched again. `next dev` never prefetches, so this only shows in a
 * production build.
 */
export function HoverLink(
  props: Omit<
    ComponentProps<typeof Link>,
    "prefetch" | "onPointerEnter" | "onPointerLeave" | "onFocus"
  >
) {
  const [reached, setReached] = useState(false)
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined)

  return (
    <Link
      {...props}
      prefetch={reached ? null : false}
      onPointerEnter={() => {
        rest.current = setTimeout(() => setReached(true), REST_MS)
      }}
      onPointerLeave={() => clearTimeout(rest.current)}
      onFocus={() => setReached(true)}
    />
  )
}
