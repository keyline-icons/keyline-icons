import Link from "next/link"

import { CATEGORY_ICONS } from "@/components/category-icons"
import { Glyph, type Style } from "@/components/glyph"
import { ArrowRight } from "@/components/icons"
import { ScenePreview, hasScene } from "@/components/scenes"
import {
  CATEGORIES_PATH,
  categoryHref,
  categoryIcons,
  type CategoryPage,
} from "@/lib/icon-categories"
import { stylesOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"

export type CategoryLink = CategoryPage & {
  count: number
  /**
   * The drawing a style page shows it by, one with the style in it. Everywhere
   * else it is the rail's own glyph, picked by hand to say what the shelf is.
   */
  sample?: Icon
}

const artIn = (icon: Icon, style: Style) =>
  icon.art[style] ?? icon.art[stylesOf(icon)[0]!]!

/**
 * A category as its own app screen, small, over its name and what it is for.
 *
 * The hub's cards were six glyphs and a sentence cut off at two lines, 42
 * times in grey, and "these got even worse" was the verdict (Zafar, 20 Dec
 * 2026). The screens are what tells one category from the next.
 */
export function CategoryCard({
  category,
  all,
  style = "stroke",
}: {
  category: CategoryLink
  all: readonly Icon[]
  style?: Style
}) {
  return (
    <Link
      href={categoryHref(category)}
      prefetch={false}
      className="group block [contain-intrinsic-size:auto_18rem] [content-visibility:auto]"
    >
      {hasScene(category) ? (
        <ScenePreview page={category} all={all} style={style} />
      ) : (
        <span className="flex h-52 items-center justify-center gap-6 rounded-xl bg-muted">
          {categoryIcons(category, all)
            .slice(0, 3)
            .map((icon) => (
              <Glyph
                key={icon.name}
                art={artIn(icon, style)}
                size={48}
                stroke={2}
              />
            ))}
        </span>
      )}
      <span className="mt-2.5 flex items-baseline justify-between gap-3 max-sm:text-sm">
        <span className="font-medium group-hover:underline group-hover:underline-offset-4">
          {category.heading}
        </span>
        <span className="text-sm text-muted-foreground tabular-nums max-sm:hidden">
          {category.count.toLocaleString("en-US")}
        </span>
      </span>
      <span className="mt-0.5 block text-sm text-muted-foreground max-sm:hidden">
        {category.use.charAt(0).toUpperCase() + category.use.slice(1)}
      </span>
    </Link>
  )
}

/**
 * Links to category pages, in columns. They were chips as wide as their words,
 * wrapped and centred, and 42 of those make a ragged cloud nobody can scan.
 *
 * On `/`, under the grid on `/icons`, and at the foot of the category and style
 * pages. The hub alone was not enough: Google read it with all 42 links on it
 * and two weeks later had opened five.
 */
export function CategoryLinks({
  categories,
  style = "stroke",
  hub,
}: {
  categories: readonly CategoryLink[]
  /** A style page draws its links in its own style. */
  style?: Style
  /** Ends on the hub, where the count leaves a hole in the last row. */
  hub?: boolean
}) {
  const row =
    "flex h-10 items-center gap-2 rounded-lg bg-muted px-2.5 text-sm transition-colors hover:bg-muted-hover"
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((category) => {
        const Sign = CATEGORY_ICONS[category.label]
        return (
          <li key={category.slug}>
            <Link
              href={categoryHref(category)}
              prefetch={false}
              className={row}
            >
              {category.sample ? (
                <Glyph
                  art={artIn(category.sample, style)}
                  size={16}
                  stroke={2}
                  className="shrink-0"
                />
              ) : (
                Sign && <Sign className="size-4 shrink-0" />
              )}
              <span className="truncate">{category.label}</span>
            </Link>
          </li>
        )
      })}
      {hub && (
        <li>
          <Link href={CATEGORIES_PATH} className={row}>
            <span className="flex-1 truncate font-medium">All categories</span>
            <ArrowRight className="size-4 shrink-0" />
          </Link>
        </li>
      )}
    </ul>
  )
}
