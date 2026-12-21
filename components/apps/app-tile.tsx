import type { ComponentType } from "react"

import { cn } from "@/lib/utils"

const WHITE = "bg-white"
const PALE = "bg-linear-to-b from-white to-[#e8e8ea]"
/** A logo that is already the whole tile. */
const WHOLE = ["", "size-full"] as const

/**
 * What stands behind each logo on the app's own icon, and how much of it the
 * logo takes. Read off the App Store on 21 Dec 2026, and the same in either
 * theme because an app's icon is.
 */
const TILES: Record<string, readonly [tile: string, logo: string]> = {
  youtube: [WHITE, "w-[74%]"],
  whatsapp: [
    "bg-linear-to-b from-[#6deb80] to-[#5bd653]",
    "w-[68%] [&_path]:fill-white",
  ],
  instagram: WHOLE,
  "google-maps": [WHITE, "h-[74%]"],
  booking: WHOLE,
  photoshop: WHOLE,
  spotify: ["bg-black", "w-[78%]"],
  telegram: [PALE, "w-[78%]"],
  camera: WHOLE,
  flighty: WHOLE,
  figma: [PALE, "h-[62%]"],
  codex: WHOLE,
  gmail: [WHITE, "w-[72%]"],
}

/** An app's icon as it stands on a phone. */
export function AppTile({
  slug,
  Logo,
}: {
  slug: string
  Logo: ComponentType<{ className?: string }>
}) {
  const tile = TILES[slug]
  if (!tile) throw new Error(`"${slug}" has no tile in app-tile.tsx.`)
  return (
    <span className={cn("flex size-full items-center justify-center", tile[0])}>
      <Logo className={tile[1]} />
    </span>
  )
}
