import type { ReactNode } from "react"

import { McpLogo, ReactLogo, VueSvelteLogo } from "@/components/brand-logos"
import { HoverLink } from "@/components/hover-link"
import { ArrowRight, Terminal } from "@/components/icons"
import { SectionHead } from "@/components/section-head"
import { cn } from "@/lib/utils"

/**
 * The shape the four package pages share: `/react-icons`,
 * `/react-native-icons`, `/cli` and `/mcp`.
 *
 * One centred column, 768px wide, which is what the homepage's installer and
 * `/custom` are set in. The first version ran the full page width with its
 * blocks in pairs, and a command of forty characters sat alone in a field
 * three times its length.
 */
const CONTAINER = "mx-auto w-full max-w-360 px-6 lg:px-8"

export function PackageHero({
  mark,
  versus,
  title,
  tail,
  lead,
  children,
}: {
  /** A logo or a drawing over the title. Left out where a picture comes next. */
  mark?: ReactNode
  /** The other set's logo, on a comparison. White in both themes: the logos
      are the sets' own files, drawn for a light page. */
  versus?: ReactNode
  title: ReactNode
  /** The end of the title, in the quieter ink. The two read as one line. */
  tail?: string
  lead: string
  children?: ReactNode
}) {
  return (
    <header className={cn(CONTAINER, "pt-8 pb-8 text-center lg:pt-12")}>
      {mark && (
        <span className="flex items-center justify-center gap-3">
          <span className="flex size-14 items-center justify-center rounded-xl bg-muted [&_svg]:size-8">
            {mark}
          </span>
          {versus && (
            <>
              <span className="text-sm text-muted-foreground">vs</span>
              <span className="flex size-14 items-center justify-center rounded-xl bg-muted dark:bg-white">
                {versus}
              </span>
            </>
          )}
        </span>
      )}
      <h1
        className={cn(
          "mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl",
          mark && "mt-6"
        )}
      >
        {title}{" "}
        {/* Its own line once there is room, so the two inks never share one. A
            comparison's two names are a line by themselves at every width. */}
        {tail && (
          <span
            className={cn("text-muted-foreground sm:block", versus && "block")}
          >
            {tail}
          </span>
        )}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base text-balance text-muted-foreground sm:text-lg">
        {lead}
      </p>
      {children && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {children}
        </div>
      )}
    </header>
  )
}

export function PackageSection({
  title,
  lead,
  children,
}: {
  title: string
  lead?: string
  children: ReactNode
}) {
  return (
    <section className={cn(CONTAINER, "pt-16 lg:pt-20")}>
      <SectionHead title={title} lead={lead} />
      <div className="mx-auto mt-8 max-w-3xl">{children}</div>
    </section>
  )
}

/** Props, tools or options: the name on the left, what it does beside it. */
export function SpecRows({
  rows,
}: {
  rows: readonly { name: string; type?: string; does: string }[]
}) {
  return (
    <dl className="divide-y rounded-lg bg-muted px-5">
      {rows.map((row) => (
        <div
          key={row.name}
          className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[11rem_1fr]"
        >
          <dt className="font-mono text-sm leading-6">{row.name}</dt>
          <dd className="text-sm leading-6 text-muted-foreground">
            {row.does}
            {row.type && (
              <span className="block text-xs leading-5">{row.type}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

const WAYS = [
  {
    href: "/react-icons",
    name: "React",
    about: "One component per icon",
    mark: <ReactLogo />,
  },
  {
    href: "/react-native-icons",
    name: "React Native",
    about: "The same names, in Expo",
    mark: <ReactLogo />,
  },
  {
    href: "/cli",
    name: "Command line",
    about: "Copy SVG files into a project",
    mark: <Terminal />,
  },
  {
    href: "/mcp",
    name: "MCP server",
    about: "For Claude Code, Codex and Cursor",
    mark: <McpLogo />,
  },
  {
    href: "/install#frameworks",
    name: "Vue and Svelte",
    about: "Every icon, through Iconify",
    mark: <VueSvelteLogo />,
  },
] as const

/** The other pages of the family, so each one leads to the rest. */
export function OtherWays({ current }: { current: string }) {
  return (
    <PackageSection title="Other ways to use the set">
      <ul className="grid gap-2 sm:grid-cols-2">
        {WAYS.filter((way) => way.href !== current).map((way) => (
          // A grid item is as wide as its longest line unless told otherwise,
          // and that line is `truncate`: at 320px it pushed the page to 356.
          <li key={way.href} className="min-w-0">
            <HoverLink
              href={way.href}
              className="group flex items-center gap-3 rounded-lg bg-muted p-3 transition-colors hover:bg-muted-hover"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-background [&_svg]:size-5">
                {way.mark}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{way.name}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {way.about}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
            </HoverLink>
          </li>
        ))}
      </ul>
    </PackageSection>
  )
}
