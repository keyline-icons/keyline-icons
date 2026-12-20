import type { ReactNode } from "react"

import { ChevronDown } from "@/components/icons"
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
    <div className="divide-y rounded-lg bg-muted px-5">
      {items.map((entry, index) => (
        <details
          key={entry.question}
          open={index === 0}
          className="faq-row group"
        >
          {/*
            `text-foreground` explicitly, not by inheritance: `/install` wraps
            its sections in `text-muted-foreground`, and a question came out
            the same grey as its answer.
          */}
          <summary className="-mx-3 flex cursor-pointer list-none items-center justify-between gap-4 rounded-md px-3 py-4 text-base font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset hover:[&_svg]:text-foreground [&::-webkit-details-marker]:hidden">
            {entry.question}
            <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>
          <p className="pr-8 pb-5 text-base leading-relaxed text-muted-foreground">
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
 * Centred at 768px on all of them, the icon pages too, where the headings above
 * it sit on the left: it closes the page, and looking the same everywhere is
 * the point of it.
 */
export function FaqSection({
  items,
  className,
  children,
}: {
  items: readonly FaqEntry[]
  className?: string
  /** A line of links under the list, since an answer cannot carry one. */
  children?: ReactNode
}) {
  return (
    <section className={className}>
      <SectionHead title="FAQ" />
      <div className="mx-auto mt-8 max-w-3xl">
        <Faq items={items} />
        {children && (
          <p
            className={cn(
              "mt-6 text-center text-sm text-balance text-muted-foreground",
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
