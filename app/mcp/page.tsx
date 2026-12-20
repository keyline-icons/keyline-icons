import type { ReactNode } from "react"
import Link from "next/link"

import { AgentDemo } from "@/components/agent-demo"
import {
  ClaudeLogo,
  CursorLogo,
  McpLogo,
  OpenAILogo,
} from "@/components/brand-logos"
import { BrowseAll } from "@/components/browse-all"
import { CodeTabs } from "@/components/code-tabs"
import { Faq } from "@/components/faq"
import { Plug } from "@/components/icons"
import { JsonLd } from "@/components/json-ld"
import {
  OtherWays,
  PackageHero,
  PackageSection,
  SpecRows,
} from "@/components/package-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import {
  AGENT_CLIENTS,
  MCP_EXAMPLE_ICON_NAMES,
  MCP_TOOLS,
} from "@/lib/agent-setup"
import { mcpFaq } from "@/lib/faq"
import { loadIcons } from "@/lib/icons"
import { faqJsonLd, pageJsonLd, pageMetadata } from "@/lib/seo"
import { SET_LICENSE } from "@/lib/site-chrome"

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
    // Word for word the `h1`.
    title: "Icon MCP server for Claude Code and Cursor",
    description:
      `Give Claude Code, Codex or Cursor ${count} free icons to search by name. ` +
      `One command, no API key, and every drawing ships inside the package.`,
  })
}

const CLIENT_LOGOS: Record<string, ReactNode> = {
  "claude-code": <ClaudeLogo className="size-4 shrink-0" />,
  codex: <OpenAILogo className="size-4 shrink-0" />,
  cursor: <CursorLogo className="size-4 shrink-0" />,
  other: <Plug className="size-4 shrink-0" />,
}

export default async function Page() {
  const icons = await loadIcons()
  const count = icons.length.toLocaleString("en-US")
  const faq = mcpFaq(icons.length)
  const found = MCP_EXAMPLE_ICON_NAMES.flatMap((name) => {
    const icon = icons.find((entry) => entry.name === name)
    return icon ? [{ name: icon.name, art: icon.art }] : []
  })

  return (
    <>
      <JsonLd data={pageJsonLd(await generateMetadata())} />
      <JsonLd data={faqJsonLd({ faq, path: "/mcp" })} />
      <SiteNav />

      <main className="pb-20">
        <PackageHero
          mark={<McpLogo />}
          title="Icon MCP server"
          tail="for Claude Code and Cursor"
          lead={`Your coding agent searches all ${count} icons and writes the right import, instead of guessing at names. No API key, free under ${SET_LICENSE}.`}
        />

        <div className="px-6">
          <CodeTabs
            label="Client"
            footer={<BrowseAll total={icons.length} />}
            tabs={AGENT_CLIENTS.map((client) => ({
              id: client.id,
              label: client.name,
              logo: CLIENT_LOGOS[client.id],
              note: client.how,
              code: client.code,
              target: `mcp:${client.id}`,
            }))}
          />
        </div>

        <PackageSection
          title="Ask for what you mean"
          lead="No icon here has trash in its name. The agent finds the right one anyway."
        >
          <AgentDemo found={found} />
        </PackageSection>

        <PackageSection
          title="Four tools"
          lead="What the agent can call once it is connected."
        >
          <SpecRows rows={MCP_TOOLS} />
          <p className="mt-6 text-center text-sm text-balance text-muted-foreground">
            No MCP client? An agent with a terminal can use the{" "}
            <Link
              href="/cli"
              className="underline underline-offset-2 hover:text-foreground"
            >
              command line tool
            </Link>
            , and one that reads the web can start at{" "}
            {/* A file rather than a route, so a plain anchor. */}
            <a
              href="/llms.txt"
              className="underline underline-offset-2 hover:text-foreground"
            >
              llms.txt
            </a>
            .
          </p>
        </PackageSection>

        <PackageSection title="FAQ">
          <Faq items={faq} className="gap-y-8 md:grid-cols-1" />
        </PackageSection>

        <OtherWays current="/mcp" />
      </main>

      <SiteFooter />
    </>
  )
}
