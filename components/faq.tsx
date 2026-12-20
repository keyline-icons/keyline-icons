import type { ReactNode } from "react"

import { Plus } from "@/components/icons"
import { SectionHead } from "@/components/section-head"
import type { FaqEntry } from "@/lib/faq"
import { cn } from "@/lib/utils"

/**
 * A list of questions that open, the same one on every page that has any.
 *
 * Until 20 Dec 2026 this was an open list, two columns on some pages and one on
 * others at three different widths, and Zafar read it as four designs of one
 * thing. Open, the homepage's ten answers were also the longest block of text
 * on the page, for a reader who came with one question.
 *
 * `details` rather than a component with state. It works before any script
 * loads, it costs the 2,702 icon pages no JavaScript, and every answer is in
 * the HTML whether or not its row is open, which is what the `FAQPage` markup
 * quoting it requires and what lets find in page open the right row by itself.
 * No shared `name`, so opening one leaves the others alone: closing a long
 * answer above the pointer would move the row being read.
 *
 * Each question is its own card. As rows of one block, split by hairlines, an
 * open answer ran into the question under it and nothing said where the part
 * being read ended (his note, the same day). The gap says it without an active
 * colour, which here would be a second grey beside the first.
 *
 * The first row starts open. A column of closed rows says nothing until it is
 * clicked, and the first question is the one most readers have.
 *
 * Answers are plain strings, and that is load-bearing rather than lazy: each
 * page emits the same array as `FAQPage` structured data, which may only quote
 * what is actually rendered. A link or a `<code>` inside an answer would fork
 * the two, so anything that wants a link goes underneath the list.
 *
 * The questions are not headings. As `h3`s they would give every page eight or
 * ten more subsections in its outline.
 */
export function Faq({ items }: { items: readonly FaqEntry[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((entry, index) => (
        <details
          key={entry.question}
          open={index === 0}
          className="faq-row group rounded-lg bg-muted transition-colors not-open:hover:bg-muted-hover"
        >
          {/*
            `text-foreground` explicitly, not by inheritance: `/install` wraps
            its sections in `text-muted-foreground`, and a question came out
            the same grey as its answer.
          */}
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 text-base font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-details-marker]:hidden">
            {entry.question}
            <Plus className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
          </summary>
          <p className="pr-13 pb-5 pl-5 text-base leading-relaxed text-muted-foreground">
            {entry.answer}
          </p>
        </details>
      ))}
    </div>
  )
}

/**
 * The whole section, heading included, for every page but `/install`, whose
 * sections carry a mark and an entry in its side list.
 *
 * 768px wide everywhere. Centred under a centred page; `align="left"` is for
 * the icon pages, whose headings all sit on the left. It was centred there too
 * until 20 Dec 2026, on the thought that the same block should look the same
 * everywhere, and one centred heading under three left ones is what Zafar
 * noticed instead.
 */
export function FaqSection({
  items,
  align = "center",
  className,
  children,
}: {
  items: readonly FaqEntry[]
  align?: "center" | "left"
  className?: string
  /** A line of links under the list, since an answer cannot carry one. */
  children?: ReactNode
}) {
  const left = align === "left"

  return (
    <section className={className}>
      {left ? (
        <h2 className="text-xl font-semibold tracking-tight">FAQ</h2>
      ) : (
        <SectionHead title="FAQ" />
      )}
      <div className={cn("max-w-3xl", left ? "mt-6" : "mx-auto mt-8")}>
        <Faq items={items} />
        {children && (
          <p
            className={cn(
              "mt-6 text-sm text-balance text-muted-foreground",
              !left && "text-center",
              "[&_a]:underline [&_a]:underline-offset-2 [&_a]:transition-colors [&_a:hover]:text-foreground"
            )}
          >
            {children}
          </p>
        )}
      </div>
    </section>
  )
}
