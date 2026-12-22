import { existsSync } from "node:fs"
import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"

import { STYLES } from "@/components/glyph"
import type { Folders } from "@/lib/icons"

const ICONS_DIR = join(process.cwd(), "icons")

/**
 * How many drawings are read at once.
 *
 * One at a time was 1.6 s of every cold start, measured on 28 Sep 2026 over
 * 9,736 drawings; 64 at a time is 180 ms. Not all of them at once: that holds
 * every file open together, which is how a process runs out of descriptors, and
 * it measured slower than 64 anyway.
 */
const READ_CONCURRENCY = 64

/**
 * The set straight off `icons/`, for `next dev`.
 *
 * Imported in one place, inside a branch the production build drops, and it has
 * to stay that way: `readFolders` in `lib/icons.ts` says why.
 */
export async function readIconFolders(): Promise<Folders> {
  const folders = STYLES.flatMap((style) => [style, `sharp/${style}`])
  const jobs = (
    await Promise.all(
      folders.map(async (folder) => {
        const dir = join(ICONS_DIR, folder)
        if (!existsSync(dir)) return []
        return (await readdir(dir))
          .filter((file) => file.endsWith(".svg"))
          .map((file) => ({ folder, name: file.slice(0, -4) }))
      })
    )
  ).flat()

  const out: Folders = Object.fromEntries(folders.map((f) => [f, {}]))
  let next = 0
  const worker = async () => {
    while (next < jobs.length) {
      const { folder, name } = jobs[next++]
      out[folder][name] = await readFile(
        join(ICONS_DIR, folder, `${name}.svg`),
        "utf8"
      )
    }
  }
  await Promise.all(Array.from({ length: READ_CONCURRENCY }, worker))
  return out
}
