import type { Metadata } from "next"

import { BrandMark } from "@/components/brand-mark"
import { BrowseAll } from "@/components/browse-all"
import { Comparisons } from "@/components/compare-page"
import { JsonLd } from "@/components/json-ld"
import { PackageHero } from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { compareHref, COMPARED_ON, RIVALS } from "@/lib/compare"
import { loadIcons } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"

export async function generateMetadata(): Promise<Metadata> {
  const count = (await loadIcons()).length.toLocaleString("en-US")
  return pageMetadata({
    path: "/compare",
    title: "Free icon sets compared, one by one",
    description: `Keyline's ${count} icons beside Lucide, Hugeicons, Font Awesome, Phosphor, Tabler Icons and Heroicons: what is free, styles, licences and code.`,
  })
}

/** The way into the six comparisons. */
export default async function Page() {
  const total = (await loadIcons()).length

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata(), {
          type: "CollectionPage",
          items: RIVALS.map((rival) => ({
            name: `Keyline vs ${rival.name}`,
            path: compareHref(rival),
          })),
        })}
      />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<BrandMark />}
          title="Free icon sets compared,"
          tail="one by one"
          lead={`Keyline has ${total.toLocaleString("en-US")} icons, each in four free styles with rounded or sharp corners. See the same icons next to the set you use now.`}
        />

        <div className="px-6">
          <div className="mx-auto max-w-3xl">
            <Comparisons />
            <BrowseAll total={total} />
            <p className="mt-4 text-center text-sm text-balance text-muted-foreground">
              Counts are from each set&apos;s own site and packages,{" "}
              {COMPARED_ON}.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
