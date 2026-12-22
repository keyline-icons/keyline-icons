import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { BrandMark } from "@/components/brand-mark"
import { CodeBlock } from "@/components/code-block"
import {
  ComparedDrawings,
  FactsTable,
  OtherComparisons,
  RivalLogo,
  Verdict,
} from "@/components/compare-page"
import { FaqSection } from "@/components/faq"
import { JsonLd } from "@/components/json-ld"
import { PackageHero, PackageSection } from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import { compareHref, findRival, RIVALS, withCount } from "@/lib/compare"
import { loadIcons, SET_RELEASED_LABEL } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  RIVALS.map((rival) => ({ slug: `keyline-vs-${rival.slug}` }))

async function load(params: Params["params"]) {
  const rival = findRival((await params).slug)
  if (!rival) notFound()
  const total = (await loadIcons()).length
  return { rival, total, count: total.toLocaleString("en-US") }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { rival, count } = await load(params)
  return pageMetadata({
    path: compareHref(rival),
    title: rival.metaTitle,
    description: withCount(rival.description, count),
  })
}

/** This set beside one other: the verdict first, then what it rests on. */
export default async function Page({ params }: Params) {
  const { rival, total, count } = await load(params)
  const faq = rival.faq(count)
  const path = compareHref(rival)

  return (
    <>
      <JsonLd
        data={pageJsonLd(await generateMetadata({ params }), {
          trail: [{ name: "Compare", path: "/compare" }],
          crumb: `Keyline vs ${rival.name}`,
        })}
      />
      <JsonLd data={faqJsonLd({ faq, path })} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<BrandMark />}
          versus={<RivalLogo rival={rival} />}
          title={`Keyline vs ${rival.name}:`}
          tail={withCount(rival.tail, count)}
          lead={rival.lead}
        />

        <div className="px-6">
          <ComparedDrawings rival={rival} total={total} />
        </div>

        <PackageSection title="Which one to pick">
          <Verdict rival={rival} />
        </PackageSection>

        <PackageSection title={`Keyline and ${rival.name} in numbers`}>
          <FactsTable
            rival={rival}
            count={count}
            released={SET_RELEASED_LABEL}
          />
        </PackageSection>

        <PackageSection title="What changes in your code" lead={rival.swapLead}>
          <CodeBlock>{rival.swap}</CodeBlock>
          <div className="mt-6 flex justify-center gap-2">
            <Button
              size="lg"
              render={
                <Link
                  href={
                    rival.slug === "lucide" ? "/install#lucide" : "/install"
                  }
                />
              }
              nativeButton={false}
            >
              Install guide
            </Button>
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/react-icons" />}
              nativeButton={false}
            >
              React package
            </Button>
          </div>
        </PackageSection>

        <FaqSection items={faq} className="px-6 pt-16 lg:px-8 lg:pt-20" />

        <OtherComparisons current={rival} />
      </main>

      <SiteFooter />
    </>
  )
}
