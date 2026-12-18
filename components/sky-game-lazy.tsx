"use client"

import dynamic from "next/dynamic"

/**
 * The star game, fetched once something is actually showing it.
 *
 * The 404 is why this is a file: Next puts the root not-found into every page's
 * payload, so whatever it imports is named on every page. This is what they
 * name, and the game behind it is only asked for when it mounts.
 */
export const SkyGameLazy = dynamic(
  () => import("@/components/sky-game").then((module) => module.SkyGame),
  { ssr: false }
)
