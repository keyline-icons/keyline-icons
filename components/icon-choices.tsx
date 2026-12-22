import { Glyph } from "@/components/glyph"
import { HoverLink } from "@/components/hover-link"
import { namesIn, type IconChoice } from "@/lib/icon-choices"
import { iconHref, stylesOf } from "@/lib/icon-pages"
import type { Icon } from "@/lib/icons"
import { cn } from "@/lib/utils"

/** An icon in its tile with its name beside it, linked to its page. */
function Named({ icon, quiet }: { icon: Icon; quiet?: boolean }) {
  return (
    <HoverLink
      href={iconHref(icon.name)}
      className={cn(
        "group flex min-w-0 items-center gap-3 transition-colors",
        quiet && "text-muted-foreground hover:text-foreground"
      )}
    >
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-lg",
          quiet ? "bg-muted-hover" : "bg-background"
        )}
      >
        <Glyph
          art={icon.art.stroke ?? icon.art[stylesOf(icon)[0]!]!}
          size={24}
          stroke={2}
        />
      </span>
      <span
        className={cn(
          "min-w-0 text-sm break-words underline-offset-2 group-hover:underline",
          !quiet && "font-medium"
        )}
      >
        {icon.name}
      </span>
    </HoverLink>
  )
}

/**
 * Which icon to use, one row per job: the one that fits, why, and the one it
 * gets mixed up with, drawn at the same size at the other end of the row.
 *
 * These were six cards with the second icon tucked into the sentence at 16px,
 * which left the reader comparing a drawing with a word. The rows are about the
 * difference between two drawings, so both get a tile.
 *
 * A real table, because that is what it is and what a search engine or an agent
 * can read back. On a phone each row folds into a block of its own: the job,
 * the two drawings side by side, then the reason.
 */
export function IconChoices({
  choices,
  all,
}: {
  choices: readonly IconChoice[]
  all: readonly Icon[]
}) {
  const icons = new Map(all.map((icon) => [icon.name, icon]))

  return (
    <div className="rounded-lg bg-muted px-5">
      <table className="w-full text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-sm text-muted-foreground [&>th]:py-3.5 [&>th]:font-normal">
            <th className="w-48 pr-6">For</th>
            <th className="w-56 pr-6">Use</th>
            <th className="pr-6">Because</th>
            <th className="w-56">Easily mixed up with</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {choices.map((choice) => (
            <tr
              key={choice.job}
              className="border-t max-md:grid max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-4 max-md:py-5 max-md:first:border-t-0 md:[&>*]:py-4 md:[&>*]:align-middle"
            >
              <th
                scope="row"
                className="text-base leading-snug font-medium max-md:col-span-2 md:pr-6"
              >
                {choice.job}
              </th>
              <td className="md:pr-6">
                <Named icon={icons.get(choice.icon)!} />
              </td>
              <td className="text-sm leading-relaxed text-muted-foreground max-md:order-last max-md:col-span-2 md:pr-6">
                {choice.why.split(/`([^`]+)`/).map((part, index) =>
                  index % 2 === 0 ? (
                    part
                  ) : (
                    <span key={part} className="font-medium text-foreground">
                      {part}
                    </span>
                  )
                )}
              </td>
              <td>
                <span className="flex flex-col gap-2">
                  {namesIn(choice.why).map((name) => (
                    <Named key={name} icon={icons.get(name)!} quiet />
                  ))}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
