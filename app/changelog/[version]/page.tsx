import Link from "next/link"
import { notFound } from "next/navigation"

import { JsonLd } from "@/components/json-ld"
import { ArrowLeft, ArrowRight } from "@/components/icons"
import {
  counted,
  headline,
  release,
  releaseHref,
  ReleaseEntry,
} from "@/components/changelog-release"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { SET_RELEASES } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"
import { RAIL_COLUMN, RAIL_PAGE, SET_TITLE } from "@/lib/site-chrome"

/**
 * One release at its own address, with every drawing it added or changed.
 *
 * An address per release rather than pages of the list, because a page number
 * moves: each new release would push the old ones onto a later page and change
 * the URL Google had indexed them under. `v1.0.0` means the same thing forever.
 *
 * `dynamicParams` shuts the route to anything that was never cut, so a made-up
 * version is a real 404 rather than an empty release.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return SET_RELEASES.map(({ version }) => ({ version: `v${version}` }))
}

type Props = { params: Promise<{ version: string }> }

async function find(param: string) {
  const data = await release()
  const index = data.entries.findIndex((entry) => `v${entry.version}` === param)
  return { data, index, entry: data.entries[index] }
}

export async function generateMetadata({ params }: Props) {
  const { entry } = await find((await params).version)
  if (!entry) return {}

  return pageMetadata({
    path: releaseHref(entry.version),
    // Absolute, because the heading already leads with the set's name and the
    // layout's template would print it twice. Word for word the `h1`.
    title: { absolute: headline(entry.version, entry.title) },
    description: releaseDescription(entry),
  })
}

/**
 * The meta description: the counted line the page opens with, then the
 * release's own title, then what the set is, as far as 160 characters allow.
 * The counted line alone was 55 to 69 characters on most releases (29 Nov
 * 2026), which says how many drawings and nothing about which.
 */
function releaseDescription(entry: Parameters<typeof counted>[0]): string {
  const base = counted(entry)
  // A title that is itself a count (the 3.x releases) would say the number twice.
  const titled =
    entry.title && !/^\d/.test(entry.title)
      ? `${base} ${entry.title.replace(/[.:]$/, "")}.`
      : base
  const tail = " Free SVG icons for React and shadcn/ui, under MIT."
  const fits = [titled + tail, titled, base + tail, base].find(
    (candidate) => candidate.length <= 160
  )
  if (fits) return fits
  // Only the first cut's line runs past 160 on its own.
  return entry.initial
    ? `The first cut of ${SET_TITLE}: ${entry.count.toLocaleString("en-US")} drawings on one 24×24 grid, built for shadcn/ui, free under MIT as SVG, JSX and React components.`
    : base
}

const NEIGHBOUR =
  "inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"

export default async function Page({ params }: Props) {
  const { data, index, entry } = await find((await params).version)
  if (!entry) notFound()

  // Newest first, so the entry before this one in the list is the newer.
  const newer = data.entries[index - 1]
  const older = data.entries[index + 1]

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata({ params }), {
          type: "CollectionPage",
          trail: [{ name: "Changelog", path: "/changelog" }],
          crumb: `v${entry.version}`,
        })}
      />
      <SiteNav />

      <main className={RAIL_PAGE}>
        <div className={`${RAIL_COLUMN} pt-6`}>
          <Link
            href="/changelog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All releases
          </Link>

          <div className="mt-8">
            <ReleaseEntry entry={entry} data={data} mode="page" />
          </div>

          <nav
            aria-label="Other releases"
            className="flex items-center justify-between gap-6 text-sm"
          >
            {newer ? (
              <Link
                href={releaseHref(newer.version)}
                prefetch={false}
                className={NEIGHBOUR}
              >
                <ArrowLeft aria-hidden="true" className="size-3.5" />v
                {newer.version}
              </Link>
            ) : (
              <span />
            )}
            {older && (
              <Link
                href={releaseHref(older.version)}
                prefetch={false}
                className={NEIGHBOUR}
              >
                v{older.version}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            )}
          </nav>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
