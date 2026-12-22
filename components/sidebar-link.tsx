import Link from "next/link"

/**
 * What a row in the demo's sidebar renders as: a link where it leads
 * somewhere, the row's own button where it does not.
 *
 * Most of them lead nowhere, and `href="#"` is not nowhere. On an `<a>` it
 * threw the homepage from the dashboard, 7,200px down, back to the top. On a
 * `Link` the page stays put, and the router loads that same page in the
 * background, 106 KB on the homepage.
 */
export function sidebarLink(url: string) {
  return url === "#" ? undefined : <Link href={url} prefetch={false} />
}
