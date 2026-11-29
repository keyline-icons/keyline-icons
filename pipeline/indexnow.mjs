#!/usr/bin/env node
/**
 * Tell IndexNow (Bing, Yandex, Seznam, Naver; Copilot reads Bing's index)
 * which pages changed, instead of waiting for their crawlers to come back.
 *
 *   node pipeline/indexnow.mjs                  pages whose lastmod is in the last 2 days
 *   node pipeline/indexnow.mjs --since 2026-11-29
 *   node pipeline/indexnow.mjs --all            every page in the sitemap
 *   node pipeline/indexnow.mjs --dry-run        list what would be sent, send nothing
 *
 * Reads the live sitemap, so run it after a deploy, never before: a URL sent
 * before its page exists is a 404 the engine remembers.
 * `.github/workflows/indexnow.yml` runs it on every successful production
 * deploy. Bing's Webmaster Tools listed IndexNow as its one recommendation on
 * 29 Nov 2026, when the site had 1,973 of 2,479 pages in Bing's index.
 *
 * The key is public by design: the engines fetch `KEY_FILE` from the site to
 * prove the ping came from whoever controls it. Google does not take IndexNow;
 * the sitemap is still how Google hears about a page.
 */
import process from "node:process"

const HOST = "keylineicons.com"
const ORIGIN = `https://${HOST}`
const KEY = "143d424870fb1a6ce8cefc17cbfd9b8e"
const KEY_FILE = `${ORIGIN}/${KEY}.txt`
const BATCH = 10_000 // the protocol's limit per request

const args = process.argv.slice(2)
const flag = (name) => args.includes(name)
const sinceArg = args[args.indexOf("--since") + 1]
const since = flag("--all")
  ? ""
  : args.includes("--since")
    ? sinceArg
    : new Date(Date.now() - 2 * 86_400_000).toISOString().slice(0, 10)

const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text()
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
  ([, block]) => ({
    url: block.match(/<loc>(.*?)<\/loc>/)?.[1].replaceAll("&amp;", "&"),
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "",
  })
)
const urls = entries
  .filter(
    (entry) => entry.url && (!since || entry.lastmod.slice(0, 10) >= since)
  )
  .map((entry) => entry.url)

console.log(
  `${entries.length} in the sitemap, ${urls.length} changed${since ? ` since ${since}` : ""}`
)
if (flag("--dry-run") || urls.length === 0) {
  for (const url of urls.slice(0, 20)) console.log(" ", url)
  process.exit(0)
}

// The key file has to answer before the engines will trust the ping.
const keyCheck = await fetch(KEY_FILE)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`${KEY_FILE} does not serve the key; not sending.`)
  process.exit(1)
}

for (let i = 0; i < urls.length; i += BATCH) {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_FILE,
      urlList: urls.slice(i, i + BATCH),
    }),
  })
  // 200 and 202 both mean accepted; 422 means a URL is off this host.
  console.log(
    `sent ${Math.min(BATCH, urls.length - i)}: ${response.status} ${response.statusText}`
  )
  if (response.status >= 300) process.exit(1)
}
