"use client"

import { toast } from "sonner"

import type { Corners, Style, StyleArt } from "@/components/glyph"
import { Download } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { track } from "@/lib/analytics"
import type { PackageManager } from "@/lib/icon-code"
import { PNG_SIZE, saveIcon, type FileFormat } from "@/lib/save-icon"

const FILES: readonly { format: FileFormat; label: string; hint: string }[] = [
  { format: "svg", label: "SVG", hint: "Scales to any size" },
  { format: "png", label: "PNG", hint: `${PNG_SIZE}px, clear background` },
]

/**
 * The button that saves an icon as a file, in the dock over the grid and on
 * the icon's own page.
 *
 * It was one button that saved an SVG. A slide, a document or a chat takes a
 * PNG, so the button now opens the two. Both surfaces render this: they had a
 * copy of the same download each, and the second copy is the one that gets
 * forgotten.
 */
export function DownloadMenu({
  name,
  style,
  corners,
  art,
  size,
  stroke,
  color,
  pm,
  surface,
  buttonSize,
  disabled = false,
  onSaved,
}: {
  name: string
  style: Style
  corners: Corners
  art: StyleArt
  size: number
  stroke: number
  color: string | null
  pm: PackageManager
  surface: "dock" | "page"
  /** Level with the Copy button beside it. */
  buttonSize: "icon" | "icon-lg"
  /** While the drawing is still on its way: there is no file to save yet. */
  disabled?: boolean
  onSaved?: () => void
}) {
  const save = async (format: FileFormat) => {
    try {
      await saveIcon(format, {
        name,
        style,
        corners,
        art,
        size,
        stroke,
        color,
        pm,
      })
      track("icon_download", { icon: name, style, format, surface })
      onSaved?.()
    } catch {
      toast.error("Couldn't save the PNG", {
        description: "Your browser wouldn't draw it. The SVG still works.",
      })
    }
  }

  return (
    <DropdownMenu disabled={disabled}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size={buttonSize}
            aria-label="Download"
            disabled={disabled}
          />
        }
      >
        <Download />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {FILES.map((file) => (
          <DropdownMenuItem
            key={file.format}
            onClick={() => void save(file.format)}
            className="flex-col items-start gap-0.5"
          >
            <span>{file.label}</span>
            <span className="text-xs text-muted-foreground">{file.hint}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
