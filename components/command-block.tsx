"use client"

import * as React from "react"

import { Check, Copy } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { track } from "@/lib/analytics"

/**
 * One command or config block, with a button that copies it.
 *
 * `CodeBlock` is for a snippet you read. This is for one you take away whole:
 * a line to run, or a file's contents. The text is in the markup either way,
 * so the page says the same thing with no script running.
 */
export function CommandBlock({
  children,
  label,
  target,
}: {
  children: string
  /** What the button copies, for a screen reader: "the Claude Code command". */
  label: string
  /** The `install_copy` target, so the copies can be told apart. */
  target: string
}) {
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
      track("install_copy", { manager: "npm", target })
    } catch {
      // Refused, so no tick. The pages this sits on have no `Toaster`, the
      // same as `components/install-terminal.tsx`, and the text is selectable.
      setCopied(false)
    }
  }

  return (
    <div className="flex items-start gap-2 rounded-lg bg-muted p-2 text-foreground">
      <pre className="min-w-0 flex-1 overflow-x-auto p-2 text-[13px] leading-relaxed">
        <code>{children}</code>
      </pre>
      <Button
        size="icon"
        variant="ghost"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="hover:bg-muted-hover"
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  )
}
