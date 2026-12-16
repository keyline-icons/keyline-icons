import {
  inStyle,
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { BLOG_POSTS } from "@/lib/blog"
import { loadIcons } from "@/lib/icons"

/**
 * The blog index's card: the drawings its posts lead with, newest post first,
 * one from each before a second from any. The posts keep their own covers in
 * `[slug]/opengraph-image.tsx`, settled with Zafar on 11 Dec 2026.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date))
  const depth = Math.max(...posts.map((post) => post.thumbnail.length))
  const names = [
    ...new Set(
      Array.from({ length: depth }, (_, i) =>
        posts.flatMap((post) => post.thumbnail.slice(i, i + 1))
      ).flat()
    ),
  ]

  return linkCard({
    tone: KEYLINE,
    head: ["Latest", "updates"],
    sub: "How Keyline Icons gets drawn, and guides to the set",
    cells: inStyle(named(icons, names).slice(0, 12), "stroke"),
  })
}
