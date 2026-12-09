import Link from "next/link"

import { Glyph } from "@/components/glyph"
import { iconHref, stylesOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"
import { cn } from "@/lib/utils"

/** The column every grid of these uses, so a shelf and a family tile alike. */
export const ICON_LINK_GRID =
  "grid grid-cols-[repeat(auto-fill,minmax(116px,1fr))] gap-2"

/**
 * One icon in a row of links, drawn above its name.
 *
 * A real `<a href>`, not a tile that opens something: these are the internal
 * link graph of every page that draws them. The icon page links its family and
 * its shelf, a category page its whole shelf, so a crawler that finds one icon
 * finds the set without the sitemap having to carry it alone.
 */
export function IconLink({ icon, current }: { icon: Icon; current?: boolean }) {
  const art = icon.art.stroke ?? icon.art[stylesOf(icon)[0]!]!

  return (
    <Link
      href={iconHref(icon.name)}
      aria-current={current ? "page" : undefined}
      className={cn(
        "group flex flex-col items-center justify-center gap-2 rounded-lg p-2 transition-colors",
        current
          ? "bg-background shadow-sm ring-1 ring-border"
          : "bg-muted hover:bg-muted-hover"
      )}
    >
      <span className="flex h-12 items-center justify-center text-foreground">
        <Glyph art={art} size={24} stroke={2} />
      </span>
      <span className="w-full truncate text-center text-xs leading-tight text-muted-foreground group-hover:text-foreground">
        {icon.name}
      </span>
    </Link>
  )
}
