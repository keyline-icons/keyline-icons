import Link from "next/link"

import { ArrowRight } from "@/components/icons"

/**
 * The last row of a package page's card: the way from the few drawings it
 * shows to all of them.
 *
 * Inside the card's frame and not under it, because the card fills the first
 * screen on a laptop and a button below it would open the page off the bottom.
 */
export function BrowseAll({
  total,
  href = "/icons",
}: {
  total: number
  href?: string
}) {
  return (
    <Link
      href={href}
      className="mt-2 flex h-10 items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors hover:bg-muted-hover"
    >
      Browse all {total.toLocaleString("en-US")} icons
      <ArrowRight className="size-4" />
    </Link>
  )
}
