const sheet = (size: number) => {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingQuality = "high"
  return [canvas, ctx] as const
}

/**
 * The tile as a picture: its background, and its logo with its own colours. It
 * runs into the corners, because the drawing rounds them.
 */
export async function photograph(tile: HTMLElement, size: number) {
  const ground = tile.firstElementChild as HTMLElement
  const logo = ground.querySelector("svg")!
  const box = tile.getBoundingClientRect()
  const at = logo.getBoundingClientRect()
  const by = size / box.width

  // An SVG in an image cannot see the page's styles, so they go in with it.
  const copy = logo.cloneNode(true) as SVGSVGElement
  const parts = [...copy.querySelectorAll<SVGElement>("*")]
  logo.querySelectorAll("*").forEach((part, i) => {
    const { fill, stroke } = getComputedStyle(part)
    parts[i]!.style.fill = fill
    parts[i]!.style.stroke = stroke
  })
  copy.removeAttribute("class")
  copy.setAttribute("width", String(at.width * by))
  copy.setAttribute("height", String(at.height * by))
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  await image.decode()

  const [art, ctx] = sheet(size)
  const { backgroundColor, backgroundImage } = getComputedStyle(ground)
  const colours = backgroundImage.match(
    /(?:rgba?|oklab|oklch|lab|color)\([^)]+\)/g
  )
  const wash = ctx.createLinearGradient(0, 0, 0, size)
  if (colours && colours.length > 1) {
    wash.addColorStop(0, colours[0]!)
    wash.addColorStop(1, colours.at(-1)!)
  }
  ctx.fillStyle = colours && colours.length > 1 ? wash : backgroundColor
  ctx.fillRect(0, 0, size, size)
  // A logo that is the whole tile has corners of its own. Its colours run on
  // under them.
  if (at.width > box.width * 0.98)
    ctx.drawImage(image, -size * 0.2, -size * 0.2, size * 1.4, size * 1.4)
  ctx.drawImage(
    image,
    (at.left - box.left) * by,
    (at.top - box.top) * by,
    at.width * by,
    at.height * by
  )

  return art
}
