import Link from "next/link"

import { Glyph, type Style } from "@/components/glyph"
import { categoryHref, type CategoryPage } from "@/lib/icon-categories"
import { stylesOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"

export type CategoryChip = Pick<CategoryPage, "slug" | "label"> & {
  count: number
  /** The drawing that stands for the category. */
  sample: Icon
}

/**
 * Links to category pages, each with one of its drawings and its count. The
 * last thing on a category page and on a style page, so both lead on into the
 * rest of the set.
 */
export function CategoryChips({
  categories,
  style = "stroke",
}: {
  categories: readonly CategoryChip[]
  /** A style page draws its chips in its own style. */
  style?: Style
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link
            href={categoryHref(category)}
            prefetch={false}
            className="flex h-9 items-center gap-2 rounded-lg bg-muted px-3 text-sm transition-colors hover:bg-muted-hover"
          >
            <Glyph
              art={
                category.sample.art[style] ??
                category.sample.art[stylesOf(category.sample)[0]!]!
              }
              size={16}
              stroke={2}
            />
            {category.label}
            <span className="text-muted-foreground tabular-nums">
              {category.count.toLocaleString("en-US")}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
