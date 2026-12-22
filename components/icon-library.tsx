"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"

import type { BrowserIcon, Corners, GridIcon, Style } from "@/components/glyph"
import type { BrowserSettings } from "@/lib/browser-settings"
import type { searchSuggestions } from "@/lib/search-suggestions"
import { completionFor, searchIndex } from "@/lib/icon-search"
import { viewOf, type IconView } from "@/lib/icon-view"
import { IconBrowser } from "@/components/icon-browser"
import { SiteHero } from "@/components/site-hero"
import { useTreatments, type Treatments } from "@/hooks/use-treatments"

/**
 * The `/icons` page below the bar, kept on what the address says.
 *
 * The page writes its own address as it is used, and an address can also
 * arrive from outside: Back, a shared link, "Icons" in the bar pressed on
 * `/icons` itself. The second kind has to win over whatever is on screen, and
 * nothing tells the two apart but having written the first. So every address
 * the page writes is noted in `own`, and one that is not in there is an
 * arrival: `visit` goes up and the view starts again from the address.
 *
 * A list rather than the last one written, because Next takes the native
 * history call up in a transition: a second write can land before the first is
 * read back, and the first would then look like somebody else's.
 */
export function IconLibrary({
  icons: sent,
  treatments: treatmentUrls,
  styles,
  carried,
  suggestions,
  settings,
}: {
  /** Every icon, with drawings only for the ones on screen. */
  icons: GridIcon[]
  /** Where each treatment's whole file can be fetched. */
  treatments: Record<Corners, string>
  /** Where one style of a treatment is, which is fetched ahead of the rest. */
  styles: Record<Corners, Record<Style, string>>
  /** The treatments the server sent drawings of. */
  carried: Corners[]
  /**
   * The names the search field offers, with their drawings. Resolved on the
   * server, which has the whole set: the icons here may be missing the
   * rounded treatment these are always drawn in.
   */
  suggestions: ReturnType<typeof searchSuggestions>
  /** The saved settings, as the server read them from the cookie. */
  settings: BrowserSettings
}) {
  const params = useSearchParams()
  const address = params.toString()
  const view = React.useMemo(
    () =>
      viewOf((key) => {
        const all = params.getAll(key)
        return all.length > 1 ? all : all[0]
      }, sent),
    [params, sent]
  )

  const [last, setLast] = React.useState(address)
  const [own, setOwn] = React.useState<string[]>([])
  const [visit, setVisit] = React.useState(0)
  if (address !== last) {
    setLast(address)
    const at = own.lastIndexOf(address)
    setOwn(at === -1 ? [] : own.slice(at + 1))
    if (at === -1) setVisit(visit + 1)
  }
  const noteOwn = React.useCallback(
    (next: string) => setOwn((list) => [...list, next]),
    []
  )

  /*
    The set, owned here so the grid and the dock read one copy, and a corner
    treatment fetched by either lands in both, and outside the part that starts
    over, so an arrival never fetches a drawing twice.

    `opening` is what this mount opened on. The server's guess is right for a
    page load and can be wrong for Back, whose saved corners or style may have
    moved on since; then the drawings on screen are the ones fetched first.
  */
  const [opening] = React.useState(() => {
    const corners = view.corners ?? settings.corners
    const style = view.style ?? "stroke"
    return {
      carried: [...new Set([...carried, corners])],
      first: { url: styles[corners][style], corners, style },
    }
  })
  const { icons, treatments } = useTreatments(
    sent,
    treatmentUrls,
    opening.carried,
    opening.first
  )

  return (
    <LibraryView
      key={visit}
      icons={icons}
      treatments={treatments}
      suggestions={suggestions}
      settings={settings}
      view={view}
      onAddress={noteOwn}
    />
  )
}

/**
 * The hero and the browser, with the search between them.
 *
 * The field is the hero's loudest element and the grid is what it filters, so
 * the query is owned here rather than by either of them. Everything else the
 * browser knows stays inside the browser.
 */
function LibraryView({
  icons,
  treatments,
  suggestions,
  settings,
  view,
  onAddress,
}: {
  icons: BrowserIcon[]
  treatments: Treatments
  suggestions: ReturnType<typeof searchSuggestions>
  settings: BrowserSettings
  /** What the address asked for on arrival. Read once, at the start. */
  view: IconView
  /** Called with every address the browser writes, before it writes it. */
  onAddress: (search: string) => void
}) {
  /**
   * Deliberately not persisted: a search that survives a reload greets you with
   * a library that looks half-built. See `lib/browser-settings.ts`. The address
   * is the exception, `?search=circle+arrow`, so a narrowed grid can be sent to
   * someone.
   *
   * Typing writes back to the address, but from inside the browser rather than
   * from here. `IconBrowser` owns the other half of what the address says, and
   * one writer for all of its keys is what stops them overwriting each other.
   */
  const [query, setQuery] = React.useState(view.query)

  const index = React.useMemo(() => searchIndex(icons), [icons])
  const completion = React.useMemo(
    () => completionFor(index, query),
    [index, query]
  )

  return (
    <>
      {/* The count comes from the icons this component was handed, so the
          heading cannot claim a number the grid below it does not have. */}
      <SiteHero
        total={icons.length}
        suggestions={suggestions}
        completion={completion}
        query={query}
        onQueryChange={setQuery}
      />

      {/* The nav's "Get started" lands here. */}
      {/* scroll-mt clears the site bar, so the anchor doesn't land under it.
          The bar is 52px below `lg` and 68 above; the margin steps with it. */}
      <div id="icons" className="scroll-mt-15 lg:scroll-mt-19">
        <IconBrowser
          icons={icons}
          treatments={treatments}
          settings={settings}
          view={view}
          onAddress={onAddress}
          query={query}
          onQueryChange={setQuery}
        />
      </div>
    </>
  )
}
