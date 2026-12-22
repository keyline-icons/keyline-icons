import { notFound } from "next/navigation"

import {
  inFourStyles,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  linkCard,
  named,
  releaseTone,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { loadIcons, SET_RELEASES } from "@/lib/icons"

/**
 * A release's card: its new drawings, each in the four styles, the way the
 * release posters show them, in the release's colour. Its counts never change
 * once it ships, so they need no id of their own.
 *
 * A release with fewer than three new drawings fills the rows with the ones it
 * redrew, then with the homepage's three: seven releases drew nothing new.
 */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image({
  params,
}: {
  params: Promise<{ version: string }>
}) {
  const { version } = await params
  const release = SET_RELEASES.find((entry) => `v${entry.version}` === version)

  if (!release) notFound()

  const icons = await loadIcons()
  const drawn = named(icons, [...release.names, ...release.updatedNames])
  const filler = named(icons, ["bell", "calendar", "map-pin"]).filter(
    (icon) => !drawn.includes(icon)
  )
  const added = release.added ?? release.names.length

  return linkCard({
    tone: releaseTone(release.version),
    head: [`v${release.version}`],
    tail: added ? [`${added} new icon${added === 1 ? "" : "s"}`] : [],
    sub: added
      ? `${release.label}, ${release.count.toLocaleString("en-US")} in all`
      : (release.title ?? release.label),
    cells: inFourStyles([...drawn, ...filler]),
  })
}
