import Link from "next/link"

import { ExpoLogo, ReactLogo } from "@/components/brand-logos"
import { CodeTabs } from "@/components/code-tabs"
import { CompareLine } from "@/components/compare-page"
import { FaqSection } from "@/components/faq"
import { IconPlayground } from "@/components/icon-playground"
import { JsonLd } from "@/components/json-ld"
import {
  OtherWays,
  PackageHero,
  PackageSection,
  SpecRows,
} from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import { reactNativeFaq } from "@/lib/faq"
import { PLAYGROUND_ICON_NAMES } from "@/lib/home"
import {
  installSet,
  metroRootSize,
  REACT_NATIVE_PACKAGE,
} from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"

/**
 * The set as a React Native package.
 *
 * `/blog/react-native-icons` compares icon fonts with SVG packages and answers
 * "which should I use". This page is for the reader who has settled on SVG
 * components and wants these, so it leads with the setup and links the post
 * for the comparison. Keep the two apart.
 */
export async function generateMetadata() {
  const count = (await loadIcons()).length.toLocaleString("en-US")

  return pageMetadata({
    path: "/react-native-icons",
    // Word for word the `h1`.
    title: `${count} free React Native icons, Expo included`,
    description:
      `React Native icon components in four styles, rounded or sharp. ` +
      `Works in Expo, takes color and size props, under 1 KB an icon. ${SET_LICENSE} licensed.`,
  })
}

const PEERS = `${REACT_NATIVE_PACKAGE} react-native-svg`

const PROPS = [
  {
    name: "color",
    does: "Paints the whole icon. Black when you leave it out.",
  },
  {
    name: "size",
    does: "Width and height together. 24 when you leave it out.",
  },
  {
    name: "strokeWidth",
    does: "The line's thickness. Every icon is drawn at 2.",
  },
  {
    name: "any svg prop",
    does: "Everything react-native-svg takes is passed through.",
  },
] as const

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = reactNativeFaq(icons.length)
  const samples = PLAYGROUND_ICON_NAMES.flatMap((name) => {
    const icon = icons.find((entry) => entry.name === name)
    return icon ? [{ name: icon.name, art: icon.art, sharp: icon.sharp }] : []
  })

  return (
    <>
      <JsonLd data={pageJsonLd(await generateMetadata())} />
      <JsonLd data={faqJsonLd({ faq, path: "/react-native-icons" })} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<ReactLogo />}
          title={`${count} free React Native icons,`}
          tail="Expo included"
          lead="Real components drawn with react-native-svg, not an icon font. Four styles, two corners, and the same names as on the web."
        />

        <div className="px-6">
          <CodeTabs
            label="Project type"
            tabs={[
              {
                id: "expo",
                label: "Expo",
                logo: <ExpoLogo className="size-4 shrink-0" />,
                note: "Expo picks the react-native-svg version your SDK expects.",
                code: `npx expo install ${PEERS}`,
                target: "react-native:expo",
              },
              {
                id: "bare",
                label: "React Native",
                logo: <ReactLogo className="size-4 shrink-0" />,
                note: "The second line links react-native-svg on iOS.",
                code: `${installSet("npm", PEERS)}\ncd ios && pod install`,
                target: "react-native:bare",
              },
            ]}
          />
        </div>

        <PackageSection
          title="Colour is a prop"
          lead="A native view has no text colour to pass down, so an icon takes its own."
        >
          <IconPlayground
            icons={samples}
            total={icons.length}
            platform="react-native"
          />
        </PackageSection>

        {/*
          Both figures are the package README's, measured in a production Metro
          bundle. The second grows with the set, so it is worked out from it.
        */}
        <PackageSection
          title="Import each icon from its own path"
          lead="Metro keeps every icon a file exports, used or not. One icon in a production bundle:"
        >
          <dl className="grid grid-cols-2 gap-2 text-center">
            {[
              { figure: "Under 1 KB", where: "from its own path" },
              {
                figure: metroRootSize(icons.length),
                where: "from the package root",
              },
            ].map((entry) => (
              <div
                key={entry.where}
                className="flex flex-col-reverse gap-1 rounded-lg bg-muted px-2 py-6"
              >
                <dt className="text-sm text-muted-foreground">{entry.where}</dt>
                <dd className="text-xl font-semibold tracking-tight sm:text-3xl">
                  {entry.figure}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-center text-sm text-balance text-muted-foreground">
            Expo strips unused icons from production builds from SDK 54. The{" "}
            <Link
              href="/blog/react-native-icons"
              className="underline underline-offset-2 hover:text-foreground"
            >
              React Native icon guide
            </Link>{" "}
            compares fonts, SVG and bundle size.
          </p>
        </PackageSection>

        <PackageSection title="Props" lead="The same on every icon.">
          <SpecRows rows={PROPS} />
          <div className="mt-6 flex justify-center gap-2">
            <Button
              size="lg"
              render={<Link href="/install#react-native" />}
              nativeButton={false}
            >
              Install guide
            </Button>
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/icons" />}
              nativeButton={false}
            >
              Browse all {count} icons
            </Button>
          </div>
        </PackageSection>

        <FaqSection items={faq} className="px-6 pt-16 lg:px-8 lg:pt-20">
          <CompareLine />
        </FaqSection>

        <OtherWays current="/react-native-icons" />
      </main>

      <SiteFooter />
    </>
  )
}
