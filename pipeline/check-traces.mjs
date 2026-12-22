#!/usr/bin/env node
// No deployed function may list thousands of files.
//
//   node pipeline/check-traces.mjs
//
// `pnpm build` runs this after `next build`. A route that reads a big folder
// builds, runs and passes every other check, and then the deploy takes half an
// hour: `pack-icons.mjs` has the story. The lists are on disk once a build is
// done, so the same mistake can fail here, in CI, with the route's name on it.
//
// Skipped on Vercel. `main` only takes a commit CI has passed, and a guard is
// no reason for a deploy to stop.

import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

if (process.env.VERCEL) process.exit(0)

/** The most any route listed on 22 Dec 2026 was 451. */
const LIMIT = 1000

const app = fileURLToPath(new URL("../.next/server/app", import.meta.url))
const traces = (await readdir(app, { recursive: true })).filter((file) =>
  file.endsWith(".nft.json")
)
if (traces.length === 0) {
  console.error(
    "No file lists under .next/server/app: this check reads nothing."
  )
  process.exit(1)
}

const counts = await Promise.all(
  traces.map(async (file) => ({
    route: `/${file.replace(/\/?(page|route)\.js\.nft\.json$/, "")}`,
    files: JSON.parse(await readFile(join(app, file), "utf8")).files.length,
  }))
)
counts.sort((a, b) => b.files - a.files)

const over = counts.filter(({ files }) => files > LIMIT)
for (const { route, files } of over) {
  console.error(`${route} ships with ${files.toLocaleString("en-US")} files`)
}
if (over.length > 0) {
  console.error(
    `\nOver ${LIMIT} files in one function. Read them from a single packed file, ` +
      `or leave the folder out with outputFileTracingExcludes in next.config.ts.`
  )
  process.exit(1)
}
console.log(
  `${counts.length} functions, ${counts[0].files} files at most (${counts[0].route})`
)
