#!/usr/bin/env node
// `icons/` and `registry/`, 43,696 files, as the nine the deployed site reads.
//
//   node pipeline/pack-icons.mjs
//
//   lib/packed/icons.json                every drawing, by folder and name
//   lib/packed/registry/<catalog>.json   every component of one catalog, by name
//
// `pnpm build` runs this before `next build`. A server function is deployed
// with a list of every file it may open, and nearly every route here reads the
// whole set: read as a folder, that is 21,848 lines on nearly every list, and
// 43,696 on the shadcn registry's. Nothing minded until Vercel's build tool,
// 69.7.0, began to end each build by opening the list behind every prerendered
// page, one after another: 46,647 pages, about two megabytes each time. On 22
// Dec 2026 that turned a deploy of three and a half minutes into one of 35,
// with nothing in the log for the last half hour, and Vercel stops a build at
// 45. `check-traces.mjs` is what keeps the lists from growing back.
//
// The text of each file goes in untouched, so the code that takes a drawing
// apart is the same wherever it came from. `next dev` still reads the folders,
// which is why a new drawing shows up there without this.
//
// Not committed: it is 44 MB of what is already in the repository.

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("..", import.meta.url))
const OUT = join(ROOT, "lib", "packed")
const STYLES = ["stroke", "two-tone", "duotone", "fill"]
/** All of a folder at once runs a process out of file descriptors. */
const AT_ONCE = 64

/** Every `ext` file in one folder, as `{ name: text }`. */
async function readAll(dir, ext) {
  const files = (await readdir(dir)).filter((file) => file.endsWith(ext))
  const texts = []
  for (let i = 0; i < files.length; i += AT_ONCE) {
    const some = files.slice(i, i + AT_ONCE)
    texts.push(
      ...(await Promise.all(
        some.map((file) => readFile(join(dir, file), "utf8"))
      ))
    )
  }
  return Object.fromEntries(
    files.map((file, i) => [file.slice(0, -ext.length), texts[i]])
  )
}

await rm(OUT, { recursive: true, force: true })
await mkdir(join(OUT, "registry"), { recursive: true })

const icons = {}
let components = 0

for (const style of STYLES) {
  icons[style] = await readAll(join(ROOT, "icons", style), ".svg")
  icons[`sharp/${style}`] = await readAll(
    join(ROOT, "icons", "sharp", style),
    ".svg"
  )
  for (const catalog of [style, `sharp-${style}`]) {
    const sources = await readAll(
      join(ROOT, "registry", catalog, "icons"),
      ".tsx"
    )
    components += Object.keys(sources).length
    await writeFile(
      join(OUT, "registry", `${catalog}.json`),
      JSON.stringify(sources)
    )
  }
}
await writeFile(join(OUT, "icons.json"), JSON.stringify(icons))

const drawings = Object.values(icons).reduce(
  (sum, folder) => sum + Object.keys(folder).length,
  0
)
console.log(
  `packed ${drawings.toLocaleString("en-US")} drawings and ` +
    `${components.toLocaleString("en-US")} components into lib/packed`
)
