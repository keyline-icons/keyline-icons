import Link from "next/link"

import { Glyph } from "@/components/glyph"
import type { IconChoice } from "@/lib/icon-choices"
import { iconHref, stylesOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"

const artFor = (icon: Icon) => icon.art.stroke ?? icon.art[stylesOf(icon)[0]!]!

/**
 * The reason, with every icon it names drawn before the name. The sentence is
 * about how two drawings differ, so it has to show the second one: a name alone
 * sends the reader back up the page to find it.
 */
function Why({
  text,
  icons,
}: {
  text: string
  icons: ReadonlyMap<string, Icon>
}) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {text.split(/`([^`]+)`/).map((part, index) => {
        if (index % 2 === 0) return part
        const icon = icons.get(part)!
        return (
          <Link
            key={part}
            href={iconHref(part)}
            className="font-medium text-foreground underline-offset-2 hover:underline"
          >
            {/* Kept on one line with the start of the name, so the drawing
                never ends a line on its own. */}
            <span className="whitespace-nowrap">
              <span className="mr-1 inline-flex align-[-0.2em]">
                <Glyph art={artFor(icon)} size={16} stroke={2} />
              </span>
              {part}
            </span>
          </Link>
        )
      })}
    </p>
  )
}

/** Which icon to use, one card per job. The copy is `lib/icon-choices.json`. */
export function IconChoices({
  id,
  title,
  choices,
  all,
}: {
  id: string
  title: string
  choices: readonly IconChoice[]
  all: readonly Icon[]
}) {
  const icons = new Map(all.map((icon) => [icon.name, icon]))

  return (
    <section id={id} className="mt-12 scroll-mt-19 border-t pt-12">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-base text-muted-foreground">
        Some drawings are easy to mix up. Here is which one fits which job.
      </p>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {choices.map((choice) => (
          <li
            key={choice.job}
            className="flex flex-col gap-4 rounded-lg bg-muted p-5"
          >
            <Link
              href={iconHref(choice.icon)}
              className="group flex items-center gap-3"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-background">
                <Glyph
                  art={artFor(icons.get(choice.icon)!)}
                  size={24}
                  stroke={2}
                />
              </span>
              <div className="min-w-0">
                <h3 className="text-base leading-snug font-medium">
                  {choice.job}
                </h3>
                <span className="block text-sm break-words text-muted-foreground underline-offset-2 group-hover:text-foreground group-hover:underline">
                  {choice.icon}
                </span>
              </div>
            </Link>
            <Why text={choice.why} icons={icons} />
          </li>
        ))}
      </ul>
    </section>
  )
}
