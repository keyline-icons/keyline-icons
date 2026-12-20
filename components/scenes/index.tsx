import type { ReactNode } from "react"

import { Glyph, artOf, type IconArt, type Style } from "@/components/glyph"
import { IconScene, SceneIcon } from "@/components/icon-scene"
import { EVERYDAY } from "@/components/scenes/everyday"
import { HOME_AND_WORK } from "@/components/scenes/home-and-work"
import type { DrawIcon, Scene } from "@/components/scenes/kit"
import { MAKING } from "@/components/scenes/making"
import { OBJECTS } from "@/components/scenes/objects"
import { OUTSIDE } from "@/components/scenes/outside"
import { PLAY } from "@/components/scenes/play"
import type { CategoryPage } from "@/lib/icon-categories"
import type { Icon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const SCENES: Record<string, Scene> = {
  ...EVERYDAY,
  ...OBJECTS,
  ...HOME_AND_WORK,
  ...MAKING,
  ...PLAY,
  ...OUTSIDE,
}

type Page = Pick<CategoryPage, "label">

/** Every shelf but Gender, which is two drawings. */
export const hasScene = (page: Page) => page.label in SCENES

const find = (all: readonly Icon[], page: Page, name: string): Icon => {
  const icon = all.find((one) => one.name === name)
  // A renamed or retired icon stops the build here, with the place to fix.
  if (!icon)
    throw new Error(`The ${page.label} screen draws "${name}", not an icon.`)
  return icon
}

/** The names a screen draws, each once, in the order it draws them. */
export function sceneIcons(page: Page): string[] {
  const names = new Set<string>()
  SCENES[page.label]?.draw((name) => void names.add(name))
  return [...names]
}

/** The screen with its switches, for the category's own page. */
export function LiveScene({
  page,
  all,
  initial,
}: {
  page: Page
  all: readonly Icon[]
  initial?: Style
}) {
  const scene = SCENES[page.label]
  if (!scene) return null
  const icons: Record<string, IconArt> = {}
  const draw: DrawIcon = (name, size = 18, className, on) => {
    const { art, sharp } = find(all, page, name)
    icons[name] = { art, sharp }
    return <SceneIcon name={name} size={size} className={className} on={on} />
  }
  const drawn = scene.draw(draw)
  return (
    <IconScene alt={scene.alt} icons={icons} initial={initial}>
      {drawn}
    </IconScene>
  )
}

/**
 * The same screen as a small picture, in one style, for a card that leads to
 * its page. Laid out at its own size and scaled to 43%, which is 768 pixels in
 * a third of the page, so a narrower card gets a narrower screen and never a
 * cropped one. Its words are set dressing, so search keeps them out of its
 * snippets.
 */
export function ScenePreview({
  page,
  all,
  style = "stroke",
  className,
}: {
  page: Page
  all: readonly Icon[]
  style?: Style
  className?: string
}): ReactNode {
  const scene = SCENES[page.label]
  if (!scene) return null
  const draw: DrawIcon = (name, size = 18, tint, on) => {
    const art = artOf(find(all, page, name), on ? "fill" : style)!
    // The hub draws hundreds of these and React sends each one twice, so the
    // attributes every outline shares come from `.scene-icon` instead. A solid
    // has no stroke and keeps its own.
    if (!("stroke-width" in art.root))
      return <Glyph art={art} size={size} stroke={2} className={tint} />
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={tint ? `scene-icon ${tint}` : "scene-icon"}
        dangerouslySetInnerHTML={{ __html: art.body }}
      />
    )
  }
  // Glass is plain tint here. At this scale a blurred backdrop samples the wrong
  // part of the photo and mirrors it, and forty of them would be slow to draw.
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      className={cn(
        "relative h-52 overflow-hidden rounded-xl bg-muted",
        className
      )}
    >
      <div className="@container absolute top-0 left-0 h-[calc(100%/0.43)] w-[calc(100%/0.43)] origin-top-left scale-[0.43] [&_[data-glass=bend]]:hidden [&_[data-glass=body]]:inset-0 [&_[data-glass=body]]:bg-[#0b1020]/55 [&_[data-glass=body]]:blur-none [&_[data-glass=body]]:backdrop-filter-none">
        {scene.draw(draw)}
      </div>
    </div>
  )
}
