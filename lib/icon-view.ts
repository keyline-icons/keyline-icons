import {
  CONTAINERS,
  CORNERS,
  STYLES,
  type Container,
  type Corners,
  type Style,
} from "@/components/glyph"
import { SORTS, type Sort } from "@/lib/browser-settings"
import { categoryLabelBySlug } from "@/lib/icon-categories"
import { gridPageCount } from "@/lib/icon-pages"

/** What an address of `/icons` asks to see. Absent means it did not say. */
export type IconView = {
  /** The drawing the dock is open on. */
  icon?: string
  query: string
  style?: Style
  shape?: Container
  /** The shelf, by its label. */
  category?: string
  corners?: Corners
  sort?: Sort
  page?: number
}

/**
 * `?page=` as a page of the unfiltered grid, or `undefined` for page 1 and
 * for anything that is not a page. A lone string of digits from 2 up to the
 * last page; `?page=1` is the bare address and has no second spelling.
 */
export function pageOf(
  value: string | string[] | undefined,
  total: number
): number | undefined {
  if (typeof value !== "string" || !/^\d{1,3}$/.test(value)) return undefined
  const page = Number(value)
  return page >= 2 && page <= gridPageCount(total) ? page : undefined
}

/**
 * The address of `/icons`, read into what the page should show.
 *
 * One reader for the server and the browser. The server needs it to send the
 * right drawings, and the browser needs it for every arrival the server's
 * props are wrong about: Back brings the page returned to out of Next's cache
 * with the props it first had, and a link to `/icons` from inside `/icons`
 * keeps the page mounted with the state it had. Until 4.0.1 only the
 * props were read, so Back lost the search and "Icons" in the bar kept it.
 *
 * Every value is checked against its own list rather than cast. They reach
 * `useState`, so an unknown string would put the grid in a state no control
 * can name and no icon matches: a blank library with every filter looking
 * untouched. Repeating a key gives an array, so only a lone string counts.
 *
 * Three legacy spellings are honoured. `?icon=arrow up` was a search before
 * `?search=` existed, and only a value that is not a drawing can still be one.
 * `?icon-style=` and `?icon-corners=` are how the preview panel used to say it
 * drew the open icon differently from the grid; the panel draws what the dock
 * says now, so they seed the grid instead, and only with `?icon=`, which is
 * the only way they were ever written.
 */
export function viewOf(
  read: (key: string) => string | string[] | undefined,
  icons: readonly { name: string }[]
): IconView {
  const text = (key: string) => {
    const value = read(key)
    return typeof value === "string" ? value.trim().slice(0, 64) : undefined
  }

  const named = text("icon") ?? ""
  const icon = icons.some((known) => known.name === named) ? named : undefined
  const pick = <T extends string>(list: readonly T[], key: string) =>
    list.find((known) => known === read(key))

  return {
    icon,
    query: text("search") ?? (icon ? "" : named),
    style: (icon && pick(STYLES, "icon-style")) || pick(STYLES, "style"),
    shape: pick(CONTAINERS, "shape"),
    category: categoryLabelBySlug(read("category")),
    corners:
      (icon && pick(CORNERS, "icon-corners")) || pick(CORNERS, "corners"),
    sort: pick(SORTS, "sort"),
    page: pageOf(read("page"), icons.length),
  }
}
