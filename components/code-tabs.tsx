"use client"

import * as React from "react"

import { Check, Copy } from "@/components/icons"
import { Segmented, SegmentedItem } from "@/components/segmented"
import { Button } from "@/components/ui/button"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

export type CodeTab = {
  id: string
  label: string
  /** A brand's mark, handed over as a node because a component cannot cross
      from the server. */
  logo?: React.ReactNode
  /** What to do with the code: run it, or which file it goes in. */
  note: string
  code: string
  /** What the command prints, shown under it and never copied. */
  output?: string
  /** The `install_copy` target, so the copies can be told apart. */
  target: string
}

/**
 * One card that holds the same step for several tools, with a logo on each tab.
 *
 * The homepage's installer, reduced to what `/mcp`, `/react-native-icons` and
 * `/cli` need. Every tab's code is in the page whichever one is open, hidden
 * rather than left out, so a search engine and an agent read all of them.
 */
export function CodeTabs({
  label,
  tabs,
  footer,
}: {
  label: string
  tabs: CodeTab[]
  /** A last row inside the card's frame. See `browse-all.tsx`. */
  footer?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(tabs[0]!.id)
  const [copied, setCopied] = React.useState(false)
  const current = tabs.find((tab) => tab.id === open) ?? tabs[0]!

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
      track("install_copy", { manager: "npm", target: current.target })
    } catch {
      // Refused, so no tick. These pages have no `Toaster`, and the text is
      // selectable.
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-lg bg-muted p-2">
      <div className="rounded-md bg-background p-2">
        <div className="flex items-center justify-between gap-2 pb-2">
          <Segmented aria-label={label}>
            {tabs.map((tab) => (
              <SegmentedItem
                key={tab.id}
                active={tab.id === open}
                onClick={() => {
                  setOpen(tab.id)
                  setCopied(false)
                }}
                className="gap-2 px-2.5 sm:px-3"
              >
                {tab.logo}
                {/* A phone has no room for four names beside four marks, so
                    the closed tabs keep the mark and say the name aloud. */}
                <span
                  className={cn(
                    tab.logo && tab.id !== open && "max-sm:sr-only"
                  )}
                >
                  {tab.label}
                </span>
              </SegmentedItem>
            ))}
          </Segmented>
          <Button
            size="icon-lg"
            variant="ghost"
            onClick={copy}
            aria-label={`Copy the code for ${current.label}`}
          >
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>

        {tabs.map((tab) => (
          <div key={tab.id} hidden={tab.id !== open}>
            <pre className="overflow-x-auto rounded-sm bg-muted px-3 py-3 font-mono text-[13px] leading-relaxed">
              <code>
                {tab.code}
                {tab.output && (
                  <span className="text-muted-foreground">
                    {`\n\n${tab.output}`}
                  </span>
                )}
              </code>
            </pre>
            <p className="px-1 pt-3 pb-1 text-sm text-muted-foreground">
              {tab.note}
            </p>
          </div>
        ))}
      </div>
      {footer}
    </div>
  )
}
