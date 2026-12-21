import type { ComponentType } from "react"

import { cn } from "@/lib/utils"

const WHITE = "bg-white"
const PALE = "bg-linear-to-b from-white to-[#e8e8ea]"
/** A logo that is already the whole tile. */
const WHOLE = ["", "size-full"] as const

/**
 * What stands behind each logo on the app's own icon, how much of it the logo
 * takes, and the colour of its edge on the wheel. Read off the App Store on
 * 21 Dec 2026, and the same in either theme because an app's icon is.
 */
const TILES: Record<
  string,
  readonly [tile: string, logo: string, edge: string]
> = {
  youtube: [WHITE, "w-[74%]", "#c9c9cf"],
  whatsapp: [
    "bg-linear-to-b from-[#6deb80] to-[#5bd653]",
    "w-[68%] [&_path]:fill-white",
    "#3f9e3f",
  ],
  instagram: [...WHOLE, "#a3245f"],
  "google-maps": [WHITE, "h-[74%]", "#c9c9cf"],
  chatgpt: [PALE, "w-[74%] text-[#0d0d0d]", "#bfbfc5"],
  booking: [...WHOLE, "#00245c"],
  photoshop: [...WHOLE, "#1d5b87"],
  spotify: ["bg-black", "w-[78%]", "#3b3b3e"],
  telegram: [PALE, "w-[78%]", "#bfbfc5"],
  camera: [...WHOLE, "#8d8d94"],
  flighty: [...WHOLE, "#46464d"],
  figma: [PALE, "h-[62%]", "#bfbfc5"],
  codex: [...WHOLE, "#46464d"],
  gmail: [WHITE, "w-[72%]", "#c9c9cf"],
}

function tileOf(slug: string) {
  const tile = TILES[slug]
  if (!tile) throw new Error(`"${slug}" has no tile in app-tile.tsx.`)
  return tile
}

/** The colour of the slab the icon is on, seen from the side. */
export const tileEdge = (slug: string) => tileOf(slug)[2]

/** An app's icon as it stands on a phone. */
export function AppTile({
  slug,
  Logo,
}: {
  slug: string
  Logo: ComponentType<{ className?: string }>
}) {
  const tile = tileOf(slug)
  return (
    <span className={cn("flex size-full items-center justify-center", tile[0])}>
      <Logo className={tile[1]} />
    </span>
  )
}
