import Link from "next/link"
import { Fragment, type ReactNode } from "react"

import { BrandMark } from "@/components/brand-mark"
import { BrowseAll } from "@/components/browse-all"
import { HoverLink } from "@/components/hover-link"
import { ArrowRight, Check } from "@/components/icons"
import { PackageSection } from "@/components/package-page"
import {
  compareHref,
  COMPARED_ICON_NAMES,
  COMPARED_ON,
  RIVALS,
  type Rival,
} from "@/lib/compare"
import { iconSvgHref } from "@/lib/icon-pages"
import { cn } from "@/lib/utils"

/**
 * The parts of `/compare` and the pages under it. They sit in the package
 * pages' column, so a comparison reads as one more page of the same site.
 */

/** Another set's own logo, on white because it was drawn for a light page. */
export function RivalLogo({
  rival,
  className,
}: {
  rival: Rival
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={rival.logo}
      alt=""
      width={32}
      height={32}
      className={cn("size-8 object-contain", className)}
    />
  )
}

/**
 * A set's name with its logo in front, wherever the two sets are told apart:
 * the mark is found faster than the word. This set's own when there is no
 * `rival`. The other's sits on white in dark mode, where Lucide's and
 * Phosphor's dark lines would otherwise vanish.
 */
function SetName({ rival, children }: { rival?: Rival; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      {rival ? (
        <RivalLogo
          rival={rival}
          className="size-5 shrink-0 dark:rounded-sm dark:bg-white dark:p-0.5"
        />
      ) : (
        <BrandMark className="size-5 shrink-0" />
      )}
      <span>{children}</span>
    </span>
  )
}

type Row = { label: string; cells: ({ src: string; alt: string } | null)[] }

function Drawings({
  name,
  rival,
  note,
  rows,
}: {
  name: string
  rival?: Rival
  note: string
  rows: Row[]
}) {
  return (
    <div className="rounded-md bg-background px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-medium">
          <SetName rival={rival}>{name}</SetName>
        </h3>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
      <ul className="mt-3 divide-y">
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-6 items-center gap-y-2 py-3 sm:grid-cols-[7rem_repeat(6,1fr)]"
          >
            <span className="col-span-6 text-sm text-muted-foreground sm:col-span-1">
              {row.label}
            </span>
            {row.cells.map((cell, index) => (
              <span
                key={index}
                className="flex h-8 items-center justify-center"
              >
                {cell ? (
                  // Plain files for the reason `IconLink` gives; fixed ink, so
                  // dark mode inverts them. Not lazy: they are the page's
                  // subject and on its first screen, and lazy left the second
                  // set blank for seconds.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cell.src}
                    alt={cell.alt}
                    width={28}
                    height={28}
                    decoding="async"
                    className="size-7 object-contain dark:invert"
                  />
                ) : (
                  <span className="text-sm text-muted-foreground">None</span>
                )}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}

const OURS = [
  ["stroke", "Stroke"],
  ["two-tone", "Two-tone"],
  ["duotone", "Duotone"],
  ["fill", "Fill"],
] as const

/**
 * The same six icons from both sets, in every style each one gives away. One
 * above the other and not side by side: a row per style is the comparison, and
 * two half-width columns would halve the drawings to make it.
 */
export function ComparedDrawings({
  rival,
  total,
}: {
  rival: Rival
  total: number
}) {
  return (
    <div className="mx-auto max-w-3xl rounded-lg bg-muted p-2">
      <div className="flex flex-col gap-2">
        <Drawings
          name="Keyline Icons"
          note="Every style is free, and each has a sharp version"
          rows={OURS.map(([style, label]) => ({
            label,
            cells: COMPARED_ICON_NAMES.map((name) => ({
              src: iconSvgHref(name, style),
              alt: `Keyline ${name} icon, ${style}`,
            })),
          }))}
        />
        <Drawings
          name={rival.name}
          rival={rival}
          note={
            rival.paid
              ? rival.styles.length > 1
                ? "The free styles"
                : "Its one free style"
              : rival.styles.length > 1
                ? "Every style"
                : "Its one style"
          }
          rows={rival.styles.map((style) => ({
            label: style.label,
            cells: COMPARED_ICON_NAMES.map((name) =>
              style.missing?.includes(name)
                ? null
                : {
                    src: `/compare/${rival.slug}/${style.folder}/${name}.svg`,
                    alt: `${rival.name} ${name} icon, ${style.label.toLowerCase()}`,
                  }
            ),
          }))}
        />
      </div>
      {rival.paid && (
        <p className="px-4 pt-3 pb-1 text-center text-sm text-balance text-muted-foreground">
          {rival.paid}
        </p>
      )}
      <BrowseAll total={total} />
    </div>
  )
}

/** When to take which, ours first. */
export function Verdict({ rival }: { rival: Rival }) {
  return (
    <div className="flex flex-col gap-2">
      {(
        [
          ["Pick Keyline if", rival.pickUs, undefined],
          [`Pick ${rival.name} if`, rival.pickThem, rival],
        ] as const
      ).map(([title, reasons, set]) => (
        <div key={title} className="rounded-lg bg-muted px-5 py-4">
          <h3 className="text-base font-medium">
            <SetName rival={set}>{title}</SetName>
          </h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {reasons.map((reason) => (
              <li
                key={reason}
                className="flex gap-3 text-base leading-relaxed text-muted-foreground"
              >
                <Check className="mt-1 size-4 shrink-0 text-foreground" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/**
 * The figures, each once. The roles are spelled out because laying a row out as
 * a grid, which a phone needs, takes a table's meaning away from it.
 */
export function FactsTable({
  rival,
  count,
  released,
}: {
  rival: Rival
  count: string
  released: string
}) {
  const theirs = rival.facts
  const rows = [
    ["Icons", count, theirs.icons],
    ["Free styles", "Stroke, two-tone, duotone, fill", theirs.styles],
    ["Corners", "Rounded and sharp", theirs.corners],
    ["Every icon in every style", `Yes, all ${count}`, theirs.coverage],
    ["Grid and line", "24px grid, 2px line", theirs.line],
    ["React", "@keyline-icons/react", theirs.react],
    ["React Native", "@keyline-icons/react-native", theirs.native],
    ["Licence", "MIT", theirs.licence],
    ["Price", "Free", theirs.price],
    ["Last release", released, theirs.released],
  ]
  const row =
    "grid grid-cols-2 gap-x-4 gap-y-1 px-5 py-3.5 text-sm leading-6 sm:grid-cols-[11.5rem_1fr_1fr]"

  return (
    <>
      <table className="block rounded-lg bg-muted" role="table">
        <thead className="block" role="rowgroup">
          <tr className={cn(row, "text-left")} role="row">
            <th className="hidden sm:block" role="columnheader">
              <span className="sr-only">What is compared</span>
            </th>
            <th className="font-medium" role="columnheader" scope="col">
              <SetName>Keyline</SetName>
            </th>
            <th className="font-medium" role="columnheader" scope="col">
              <SetName rival={rival}>{rival.name}</SetName>
            </th>
          </tr>
        </thead>
        <tbody className="block divide-y border-t" role="rowgroup">
          {rows.map(([label, ours, other]) => (
            <tr key={label} className={row} role="row">
              <th
                className="col-span-2 text-left font-normal text-muted-foreground sm:col-span-1"
                role="rowheader"
                scope="row"
              >
                {label}
              </th>
              <td className="min-w-0 wrap-break-word" role="cell">
                {ours}
              </td>
              <td
                className="min-w-0 wrap-break-word text-muted-foreground"
                role="cell"
              >
                {other}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-center text-sm text-balance text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-foreground">
        {rival.name} figures are from{" "}
        <a href={rival.site} target="_blank" rel="noopener">
          its own site
          <span className="sr-only">{" (opens in a new tab)"}</span>
        </a>{" "}
        and packages, <span className="whitespace-nowrap">{COMPARED_ON}</span>.
        Its drawings are shown under{" "}
        <a href="/compare/THIRD-PARTY-LICENSES.txt">its own licence</a>.
      </p>
    </>
  )
}

/** Every comparison but the one being read. Two across where it is a section of
    a longer page, one where it is the page. */
export function Comparisons({
  current,
  className = "flex flex-col gap-2",
}: {
  current?: Rival
  className?: string
}) {
  return (
    <ul className={className}>
      {RIVALS.filter((rival) => rival !== current).map((rival) => (
        <li key={rival.slug}>
          <HoverLink
            href={compareHref(rival)}
            className="flex items-center gap-3 rounded-lg bg-muted p-3 transition-colors hover:bg-muted-hover"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-background dark:bg-white">
              <RivalLogo rival={rival} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">
                Keyline vs {rival.name}
              </span>
              <span className="block text-sm text-muted-foreground">
                {rival.summary}
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
          </HoverLink>
        </li>
      ))}
    </ul>
  )
}

/**
 * The same six as a sentence, for a page whose reader is choosing a set and
 * whose subject is something else.
 */
export function CompareLine() {
  return (
    <>
      Still choosing? Keyline next to{" "}
      {RIVALS.map((rival, index) => (
        <Fragment key={rival.slug}>
          {index > 0 && (index === RIVALS.length - 1 ? " and " : ", ")}
          <Link href={compareHref(rival)}>{rival.name}</Link>
        </Fragment>
      ))}
      .
    </>
  )
}

export function OtherComparisons({ current }: { current: Rival }) {
  return (
    <PackageSection title="Other comparisons">
      <Comparisons current={current} />
    </PackageSection>
  )
}
