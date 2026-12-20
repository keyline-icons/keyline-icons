"use client"

import * as React from "react"

import { ICON_LINK_GRID } from "@/components/icon-link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const HASH = "#all"

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify)
  return () => window.removeEventListener("hashchange", notify)
}

/**
 * A category's tiles, the first rows of them until the reader asks for the rest.
 *
 * The longest shelf is 210 drawings, twenty-seven rows, and everything the page
 * says about choosing and using them sat underneath. Every tile is in the HTML
 * whichever state it is in: these links are how a crawler reaches the icon
 * pages, so the rest are hidden and not left out.
 *
 * Opening it puts `#all` in the address, so coming back from an icon's page
 * finds the shelf as it was left.
 */
export function IconShelf({
  clamp,
  short,
  label,
  children,
}: {
  /** Whether the shelf is long enough to be worth folding. */
  clamp: boolean
  /** Less than one row, so it is centred: in a grid two tiles sat alone at the
      left edge under a centred heading. */
  short: boolean
  /** "Show all 127 AI icons". */
  label: string
  children: React.ReactNode
}) {
  const [opened, setOpened] = React.useState(false)
  const linked = React.useSyncExternalStore(
    subscribe,
    () => window.location.hash === HASH,
    () => false
  )
  const folded = clamp && !opened && !linked

  return (
    <>
      <div
        className={cn(
          short
            ? "flex flex-wrap justify-center gap-2 [&>*]:w-30"
            : ICON_LINK_GRID,
          // Four rows of eight on a desktop, eight of two on a phone.
          folded &&
            "max-sm:[&>*:nth-child(n+17)]:hidden [&>*:nth-child(n+33)]:hidden"
        )}
      >
        {children}
      </div>
      {folded && (
        <div className="mt-6 flex justify-center">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => {
              setOpened(true)
              window.history.replaceState(null, "", HASH)
            }}
          >
            {label}
          </Button>
        </div>
      )}
    </>
  )
}
