import Link from "next/link"

import { CommandBlock } from "@/components/command-block"
import { Faq } from "@/components/faq"
import { ArrowRight } from "@/components/icons"
import { ICON_LINK_GRID, IconLink } from "@/components/icon-link"
import { JsonLd } from "@/components/json-ld"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import {
  AGENT_CLIENTS,
  MCP_EXAMPLE_ICON_NAMES,
  MCP_TOOLS,
} from "@/lib/agent-setup"
import { mcpFaq } from "@/lib/faq"
import { installIcon } from "@/lib/icon-code"
import { loadIcons } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"
import { cn } from "@/lib/utils"

/**
 * The MCP server's own page.
 *
 * `@keyline-icons/mcp` was installed 1,615 times in the second week of
 * December 2026 and the site did not mention it once: not on `/`, not on
 * `/install`, nowhere a search or an agent could read. This is the page that
 * says it exists, how to connect it and what it answers.
 *
 * Its subject is the server, so it takes "icon MCP server" and the names of
 * the agents, and leaves installing the React package to `/install`.
 */
export async function generateMetadata() {
  const count = (await loadIcons()).length.toLocaleString("en-US")

  return pageMetadata({
    path: "/mcp",
    // Word for word the `h1`, as on `/install`.
    title: "Icon MCP server for Claude Code and Cursor",
    description:
      `Give Claude Code, Codex or Cursor ${count} free icons to search by name. ` +
      `One command, no API key, and every drawing ships inside the package.`,
  })
}

const SECTION = "mt-16 border-t pt-12"
const HEADING = "text-xl font-semibold tracking-tight"
const LEAD = "mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground"
const LINK = "underline underline-offset-2 hover:text-foreground"

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = mcpFaq(icons.length)
  const found = MCP_EXAMPLE_ICON_NAMES.flatMap(
    (name) => icons.find((icon) => icon.name === name) ?? []
  )

  return (
    <>
      <JsonLd data={pageJsonLd(await generateMetadata())} />
      <JsonLd data={faqJsonLd({ faq, path: "/mcp" })} />
      <SiteNav />

      <main className="mx-auto w-full max-w-360 px-6 pb-16 lg:px-8">
        <header className="flex max-w-3xl flex-col gap-3 pt-10 pb-4">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Icon MCP server for Claude Code and Cursor
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Your coding agent can search all {count} Keyline icons, read any
            drawing and write the right import, instead of guessing at names.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            It runs on your machine, needs no API key, and is free under the{" "}
            {SET_LICENSE} licence like the icons.
          </p>
        </header>

        {/*
          Every client's block on the page at once rather than behind tabs. A
          tab hides three of the four from a reader scanning for their own
          tool, and from anything that reads the page without clicking.
        */}
        <section id="connect" className="scroll-mt-24 pt-8">
          <h2 className={HEADING}>Connect it</h2>
          <div className="mt-6 grid gap-x-10 gap-y-10 lg:grid-cols-2">
            {AGENT_CLIENTS.map((client) => (
              <div key={client.id} className="flex min-w-0 flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-medium">{client.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {client.how}
                  </p>
                </div>
                <CommandBlock
                  label={
                    client.id === "other"
                      ? "the setup for any other client"
                      : `the setup for ${client.name}`
                  }
                  target={`mcp:${client.id}`}
                >
                  {client.code}
                </CommandBlock>
              </div>
            ))}
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>Ask for what you mean</h2>
          <p className={LEAD}>
            You don&apos;t need to know what an icon is called. Ask for a button
            with a trash icon and the agent searches for trash, finds these
            four, and imports one that exists. No icon here has trash in its
            name.
          </p>
          <div className={`${ICON_LINK_GRID} mt-6 max-w-3xl`}>
            {found.map((icon) => (
              <IconLink key={icon.name} icon={icon} />
            ))}
          </div>
          <p className={cn(LEAD, "mt-6")}>
            A misspelt name gets the closest real one back, and a search the set
            can&apos;t answer says so, so the agent stops looking rather than
            inventing an import.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>What the agent can do with it</h2>
          <dl className="mt-6 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {MCP_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col gap-2 rounded-lg bg-muted p-4"
              >
                <dt className="font-mono text-sm">{tool.name}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {tool.does}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The two other ways in, for an agent that has a shell or a browser
            and no MCP client. */}
        <section className={SECTION}>
          <h2 className={HEADING}>Without MCP</h2>
          <p className={LEAD}>
            An agent with a terminal can run the command line tool, which copies
            an icon into your project as an SVG file and installs nothing:
          </p>
          <div className="mt-6 max-w-3xl">
            <CommandBlock label="the command line tool" target="mcp:cli">
              {installIcon("npm", "camera", "stroke")}
            </CommandBlock>
          </div>
          <p className={cn(LEAD, "mt-6")}>
            One that reads the web can start at{" "}
            {/* A file rather than a route, so a plain anchor. */}
            <a href="/llms.txt" className={LINK}>
              llms.txt
            </a>
            , which lists every address the set is served from. In React, the{" "}
            <Link href="/react-icons" className={LINK}>
              components
            </Link>{" "}
            are one package, and the{" "}
            <Link href="/install" className={LINK}>
              install guide
            </Link>{" "}
            covers everything else.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>FAQ</h2>
          <Faq items={faq} className="mt-8" />
        </section>

        <div className="mt-16">
          <Button render={<Link href="/icons" />} nativeButton={false}>
            Browse all {count} icons
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
