import { Bin } from "@/components/icons"
import { Glyph } from "@/components/glyph"
import { Button } from "@/components/ui/button"
import type { Icon } from "@/lib/icons"

/**
 * One request followed through the MCP server, from the sentence to the button.
 *
 * The two replies are the server's own, run against `packages/mcp` on 20 Dec
 * 2026: searching for trash returns these four in this order, and the import
 * is what `get_react_usage` prints for `bin`. If either changes, run it again
 * rather than editing the words to fit.
 */
export function AgentDemo({ found }: { found: Pick<Icon, "name" | "art">[] }) {
  return (
    <div className="rounded-lg bg-muted p-2">
      <div className="flex flex-col gap-6 rounded-md bg-background p-5 sm:p-6">
        <p className="ml-auto max-w-sm rounded-lg bg-muted px-4 py-2.5 text-sm">
          Add a delete button with a trash icon
        </p>

        <Step tool="search_icons" input="trash">
          <ul className="grid grid-cols-4 gap-2 sm:max-w-sm">
            {found.map((icon) => (
              <li
                key={icon.name}
                className="flex flex-col items-center gap-2 rounded-md bg-muted py-3"
              >
                {icon.art.stroke && (
                  <Glyph art={icon.art.stroke} size={24} stroke={2} />
                )}
                <span className="text-xs text-muted-foreground">
                  {icon.name}
                </span>
              </li>
            ))}
          </ul>
        </Step>

        <Step tool="get_react_usage" input="bin">
          <pre className="overflow-x-auto rounded-sm bg-muted px-3 py-2.5 font-mono text-[13px]">
            <code>{`import { Bin } from "@keyline-icons/react"`}</code>
          </pre>
        </Step>

        <div className="flex items-center justify-between gap-4 border-t pt-5">
          <span className="text-sm text-muted-foreground">What you get</span>
          {/* A picture of a button, so it takes no click and no focus. */}
          <Button
            size="lg"
            variant="destructive"
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-none"
          >
            <Bin data-icon="inline-start" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}

function Step({
  tool,
  input,
  children,
}: {
  tool: string
  input: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <p className="font-mono text-[13px]">
        {tool}{" "}
        <span className="text-muted-foreground">&quot;{input}&quot;</span>
      </p>
      {children}
    </div>
  )
}
