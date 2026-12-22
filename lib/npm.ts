import {
  CLI_PACKAGE,
  MCP_PACKAGE,
  REACT_NATIVE_PACKAGE,
  REACT_PACKAGE,
} from "@/lib/icon-code"

/** Every package the scope publishes. A fifth belongs here the day it goes out. */
const PACKAGES = [REACT_PACKAGE, REACT_NATIVE_PACKAGE, CLI_PACKAGE, MCP_PACKAGE]

/**
 * How often the set has been downloaded from npm, or `null` when npm will not
 * say.
 *
 * Summed across every package, because the landing page states one fact about
 * the set rather than four about its entry points, and the badge that shows it
 * links to the scope's page, which lists them all. React Native was missing
 * from the sum until 4.0.1, 11,430 downloads of 134,602.
 *
 * Built the way `repoStars` in `lib/github.ts` is, for the same reasons:
 * server-side so the number is in the HTML at first paint and costs the browser
 * nothing, `revalidate` so the whole site spends a handful of calls a day
 * rather than one per visit, and never throwing, because a download count is
 * not worth a 500. A day matches the star count in the bar, which is why it is
 * not an hour (see `repoStars`): a shorter timer here would set the landing
 * page rebuilding on it instead.
 *
 * `null` for any failure, including one package of the four. A partial sum would
 * be a number that looks right and is quietly low, and the badge simply not
 * rendering is the honest way to say npm did not answer.
 */
export async function npmDownloads(): Promise<{
  total: number
  lastWeek: number
} | null> {
  const perPackage = await Promise.all(
    PACKAGES.map(async (name) => {
      const [windows, lastWeek] = await Promise.all([
        Promise.all(totalPeriods().map((period) => downloads(period, name))),
        // npm's own "last-week", not the last seven days of a range: a range
        // pads the days npm has not counted yet with zeros, so its tail reads
        // as a collapse that never happened. This is the figure npm's package
        // page calls weekly downloads.
        downloads("last-week", name),
      ])

      if (lastWeek === null || windows.includes(null)) return null

      return { total: sum(windows as number[]), lastWeek }
    })
  )

  if (perPackage.includes(null)) return null

  const counts = perPackage as { total: number; lastWeek: number }[]
  return {
    total: sum(counts.map((count) => count.total)),
    lastWeek: sum(counts.map((count) => count.lastWeek)),
  }
}

/** The day `@keyline-icons/react`, the first of them, was published. */
const FIRST_PUBLISHED = "2026-08-20"

/**
 * npm clamps a date range to 18 months and does not say so: ask for three
 * years and the answer comes back with a later `start` and a smaller number.
 * So the all-time count is asked for in windows that stay under the limit.
 */
const WINDOW_DAYS = 500

const DAY = 24 * 60 * 60 * 1000

function totalPeriods(): string[] {
  const day = (time: number) => new Date(time).toISOString().slice(0, 10)
  const today = Date.now()
  const periods: string[] = []

  for (
    let start = Date.parse(FIRST_PUBLISHED);
    start <= today;
    start += WINDOW_DAYS * DAY
  ) {
    const end = Math.min(start + (WINDOW_DAYS - 1) * DAY, today)
    periods.push(`${day(start)}:${day(end)}`)
  }

  return periods
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0)
}

async function downloads(period: string, name: string): Promise<number | null> {
  try {
    const response = await fetch(
      `https://api.npmjs.org/downloads/point/${period}/${name}`,
      { next: { revalidate: 86400 } }
    )

    if (!response.ok) return null

    const body: unknown = await response.json()
    const count =
      typeof body === "object" && body !== null
        ? (body as { downloads?: unknown }).downloads
        : undefined

    return typeof count === "number" ? count : null
  } catch {
    return null
  }
}
