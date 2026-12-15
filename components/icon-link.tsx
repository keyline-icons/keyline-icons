import Link from "next/link"

import { Glyph, type Style } from "@/components/glyph"
import { iconHref, iconSvgHref, stylesOf } from "@/lib/icon-pages"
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
 *
 * With a `style`, the drawing is that style's file from `/svg/` rather than
 * inline stroke: a style page is a page of pictures of the style, and only an
 * `<img>` is a picture image search can index. A plain `<img>`, for the reason
 * the icon page's styles row gives: `next/image` changes the address with
 * every deploy. The file's ink is fixed, so dark mode inverts it.
 */
export function IconLink({
  icon,
  current,
  style,
}: {
  icon: Icon
  current?: boolean
  style?: Style
}) {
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
        {style ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={iconSvgHref(icon.name, style)}
            alt={`${icon.name} icon, ${style} style`}
            width={24}
            height={24}
            loading="lazy"
            decoding="async"
            className="size-6 dark:invert"
          />
        ) : (
          <Glyph art={art} size={24} stroke={2} />
        )}
      </span>
      <span className="w-full truncate text-center text-xs leading-tight text-muted-foreground group-hover:text-foreground">
        {icon.name}
      </span>
    </Link>
  )
}
