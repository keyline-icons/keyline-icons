"use client"

import * as React from "react"

import {
  type BrowserSettings,
  parseSettings,
  SETTINGS_COOKIE,
  SETTINGS_MAX_AGE,
  serializeSettings,
} from "@/lib/browser-settings"

const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** What this visit wrote, for a browser that refuses to keep the cookie. */
let written = ""

const readStored = () => {
  const prefix = `${SETTINGS_COOKIE}=`
  const cookie = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(prefix))
  return cookie ? cookie.slice(prefix.length) : written
}

/** Saves a change over what is already saved, and tells every reader of it. */
const store = (patch: Partial<BrowserSettings>) => {
  const next = { ...parseSettings(readStored() || undefined), ...patch }
  written = serializeSettings(next)
  // `Lax` and no `Secure`: it is a display preference, and the site runs on
  // plain http in development.
  document.cookie = `${SETTINGS_COOKIE}=${written}; path=/; max-age=${SETTINGS_MAX_AGE}; SameSite=Lax`
  listeners.forEach((listener) => listener())
}

/**
 * The settings on a page that is built ahead of time, read from the browser.
 *
 * A store rather than state seeded by an effect: React hydrates on the empty
 * server snapshot, so the first client render matches the static HTML, and then
 * re-renders on the real cookie in the same task. A client navigation has no
 * HTML to match and gets the real value on its first render. See
 * `SETTINGS_PREPAINT` for how the wait stays invisible.
 */
export function useStoredSettings() {
  const raw = React.useSyncExternalStore(subscribe, readStored, () => "")
  const settings = React.useMemo(() => parseSettings(raw || undefined), [raw])

  return [settings, store] as const
}

/** The two settings an address can ask for, over what is saved. */
type Asked = Partial<Pick<BrowserSettings, "corners" | "sort">>

/**
 * The settings on the browser page, which the server renders with the cookie
 * it was sent.
 *
 * The same store as above, hydrated on the server's own reading of the cookie,
 * so the first client render matches the HTML and nothing moves after paint.
 * After that the cookie in the browser is what counts, not the one in the
 * props: Back brings this page out of Next's cache with the props of its first
 * visit, and until 4.0.1 it came back at those settings and saved them
 * over the reader's with the next change.
 *
 * `asked` is what the address says, `?corners=sharp` or `?sort=newest`. It
 * draws the page that way without saving anything: the reader's own choice
 * survives a link and takes over the moment they make one.
 */
export function useBrowserSettings(sent: BrowserSettings, asked: Asked) {
  const seed = React.useMemo(() => serializeSettings(sent), [sent])
  const raw = React.useSyncExternalStore(subscribe, readStored, () => seed)
  const [over, setOver] = React.useState(asked)

  const settings = React.useMemo(
    () => ({ ...parseSettings(raw || undefined), ...over }),
    [raw, over]
  )

  const update = React.useCallback((patch: Partial<BrowserSettings>) => {
    store(patch)
    setOver((current) => {
      const rest = { ...current }
      if ("corners" in patch) delete rest.corners
      if ("sort" in patch) delete rest.sort
      return rest
    })
  }, [])

  return [settings, update] as const
}
