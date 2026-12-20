import type { Corners, Style, StyleArt } from "@/components/glyph"
import { downloadName, snippet, type PackageManager } from "@/lib/icon-code"

/** What an icon can be saved as. */
export type FileFormat = "svg" | "png"

/**
 * The saved PNG's width and height. One size rather than a list, because a
 * PNG scales down cleanly and not up, so the large one covers the small ones:
 * this fills a slide and `house` still comes to 42 KB.
 */
export const PNG_SIZE = 1024

type Drawing = {
  name: string
  style: Style
  corners: Corners
  art: StyleArt
  /** The size and stroke set on screen. A PNG takes the stroke and not the
      size, which is a pixel count for code and far too small for a picture. */
  size: number
  stroke: number
  /** The colour picked on screen, or none. Only the PNG takes it: the SVG keeps
      `currentColor`, as every snippet does, and follows the text around it. */
  color: string | null
  pm: PackageManager
}

function save(file: Blob, as: string) {
  const url = URL.createObjectURL(file)
  const link = document.createElement("a")
  link.href = url
  link.download = as
  link.click()
  URL.revokeObjectURL(url)
}

const svgBlob = (markup: string) =>
  new Blob([`${markup}\n`], { type: "image/svg+xml" })

/**
 * The drawing on a canvas, in the reader's own browser, so nothing is sent
 * anywhere and no size of any icon has to be rendered ahead and hosted.
 *
 * The markup arrives with its ink already written in. `currentColor` has no
 * page around it here, so left alone it would come out black whatever colour
 * the reader had picked, and a PNG can't be recoloured afterwards.
 */
async function png(markup: string): Promise<Blob> {
  const url = URL.createObjectURL(svgBlob(markup))
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const canvas = document.createElement("canvas")
    canvas.width = PNG_SIZE
    canvas.height = PNG_SIZE
    canvas.getContext("2d")!.drawImage(image, 0, 0, PNG_SIZE, PNG_SIZE)

    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("No PNG"))),
        "image/png"
      )
    )
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Saves one drawing to the reader's downloads. Rejects if the PNG fails. */
export async function saveIcon(
  format: FileFormat,
  { name, style, corners, art, size, stroke, color, pm }: Drawing
) {
  const markup = snippet("svg", name, style, art, {
    size: format === "png" ? PNG_SIZE : size,
    stroke,
    pm,
    corners,
  })
  save(
    format === "png"
      ? await png(markup.replaceAll("currentColor", color ?? "#000"))
      : svgBlob(markup),
    downloadName(name, style, corners, format)
  )
}
