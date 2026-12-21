import type { Metadata } from "next"

import {
  APP_COUNT,
  appIconCount,
  AppLinks,
  EverydayApps,
} from "@/components/apps"
import { BrowseAll } from "@/components/browse-all"
import { JsonLd } from "@/components/json-ld"
import { PackageHero } from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { appsHref } from "@/lib/icon-treatments"
import { loadIcons } from "@/lib/icons"
import { pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_TITLE } from "@/lib/site-chrome"

export const metadata: Metadata = pageMetadata({
  path: "/everyday-apps",
  // The `h1`, less the set's name, which the title template adds.
  title: "Your everyday apps",
  description:
    `YouTube, WhatsApp, ChatGPT, Figma and ${APP_COUNT - 4} more apps, rebuilt with every ` +
    `icon swapped for one from ${SET_TITLE}. Switch the style and compare.`,
})

/**
 * The set on screens everyone already knows by heart. The demos beside it show
 * apps invented for the purpose, where nobody can tell what a different icon
 * changed.
 */
export default async function Page() {
  const [all, rest] = await Promise.all([loadIcons(), appsHref()])

  return (
    <>
      <JsonLd data={pageJsonLd(metadata)} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          title="Your everyday apps"
          tail={`with ${SET_TITLE}`}
          lead={`${APP_COUNT} apps you know by heart, rebuilt with ${appIconCount()} icons from the set in place of their own. Switch the style and every screen follows.`}
        />

        {/*
          The page's full width, not the 1,024px of the pages beside it: these
          are desktop apps, and they need a desktop's room.
        */}
        <div className="mx-auto w-full max-w-360 px-6 lg:px-8">
          <AppLinks className="mt-9 mb-10" />
          <EverydayApps all={all} rest={rest} />

          <div className="mx-auto mt-20 max-w-3xl">
            <BrowseAll total={all.length} />
            <p className="mt-4 text-center text-sm text-balance text-muted-foreground">
              These are design studies, not the real apps. {SET_TITLE} is not
              connected to any of these companies, and their names and logos
              belong to them.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
