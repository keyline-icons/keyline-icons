import choices from "@/lib/icon-choices.json"
import scenes from "@/lib/icon-scenes.json"
import type { CategoryPage } from "@/lib/icon-categories"

/**
 * Which icon to use: a job, the drawing for it, and what sets that drawing
 * apart from the one it gets mixed up with.
 *
 * A shelf shows what there is and says nothing about choosing. `volume-x` and
 * `volume-off` sit side by side, both mean silence, and the only help was two
 * names. These are the pairs people stop at, so a row earns its place by naming
 * the other candidate, not by describing the icon again: that is what
 * `lib/icon-usage.json` does, on the icon's own page.
 *
 * Not every shelf has any. Choosing between a bee and a whale needs no advice,
 * and six made-up rows on every page would be filler. A shelf with none has no
 * section.
 *
 * Hand-written against the drawings, not against the usage lines, which had
 * four wrong when these were checked (20 Dec 2026). `pipeline/check-choices.mjs`
 * fails the build when a name here leaves the set or moves to another shelf.
 */
export type IconChoice = {
  /** "Sort largest first": what somebody is trying to show. */
  job: string
  icon: string
  /** One or two sentences. Names in backticks are drawn and linked. */
  why: string
}

const CHOICES: Record<string, IconChoice[]> = (
  choices as { choices: Record<string, IconChoice[]> }
).choices

export const choicesFor = (page: Pick<CategoryPage, "label">): IconChoice[] =>
  CHOICES[page.label] ?? []

/** The icons a reason names, in order: the ones the pick gets mixed up with. */
export const namesIn = (why: string): string[] =>
  [...why.matchAll(/`([^`]+)`/g)].map((match) => match[1]!)

/**
 * One row of the panel a category page draws: an icon from the shelf beside
 * the words an app would put next to it, with a value, a switch, or neither.
 *
 * The advice says "A countdown"; the panel says "Held for you, 04:59". Where a
 * shelf has both, they are the same six icons, so the table explains what the
 * panel has just shown. The check holds that.
 */
export type IconSceneRow = {
  icon: string
  label: string
  value?: string
  on?: boolean
}

export type IconScene = { title: string; rows: IconSceneRow[] }

const SCENES: Record<string, IconScene> = (
  scenes as { scenes: Record<string, IconScene> }
).scenes

/** Every shelf but Gender, which is two drawings. */
export const sceneFor = (
  page: Pick<CategoryPage, "label">
): IconScene | undefined => SCENES[page.label]
