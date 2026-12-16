import { notFound } from "next/navigation"

import {
  iconLinkCard,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
} from "@/components/link-card"
import { loadIcons } from "@/lib/icons"
import { SET_TITLE } from "@/lib/site-chrome"

/**
 * The card an icon page unfurls into: the drawing in its four styles, big,
 * beside its name, in its shelf's colour. The look is
 * `components/link-card.tsx`, shared with every other page's card.
 *
 * Its own card rather than its shelf's: a link to an icon page is a link whose
 * whole value is which drawing it is.
 *
 * Not prerendered. Thousands of PNGs at build would cost minutes for images
 * that are only ever fetched when a link is actually shared; Next generates
 * and caches each on first request instead.
 */
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

const find = async (name: string) =>
  (await loadIcons()).find((icon) => icon.name === name)

/**
 * `alt` is a static export and cannot see the params, so the per-icon alt has
 * to come from here instead. One entry: this segment has one card, it just
 * needs to be able to name the icon on it. Some platforms read this aloud.
 */
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params

  return [
    {
      id: "card",
      alt: `The ${name} icon from ${SET_TITLE}, drawn on a 24×24 grid`,
      size,
      contentType,
    },
  ]
}

export default async function Image({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const icon = await find(name)

  if (!icon) notFound()

  return iconLinkCard(icon)
}
