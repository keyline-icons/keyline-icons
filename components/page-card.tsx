import { readFile } from "node:fs/promises"
import path from "node:path"

import { ImageResponse } from "next/og"

import { BrandMarkFlat } from "@/components/brand-mark"
import {
  ART,
  drawing,
  Frame,
  H,
  LINK_CARD_SIZE,
  MUTED,
  PAD,
  Words,
  type Cell,
} from "@/components/link-card"

/**
 * Link cards for the package and comparison pages.
 *
 * All eleven first went out on `linkCard`, nine with the same camera, calendar
 * and house, so a link to one looked like a link to any other. The house look
 * stays (white, the mark, the words on the left, see `link-card.tsx`); what
 * stands on the right is the page's own subject.
 */

const TALL = H - 2 * PAD

/** `ink` laid over white at `share`: Satori has no `color-mix`. */
function tint(ink: string, share: number) {
  const mix = [1, 3, 5].map((at) => {
    const channel = parseInt(ink.slice(at, at + 2), 16)
    return Math.round(255 + (channel - 255) * share)
  })
  return `rgb(${mix.join(",")})`
}

/** Rows of drawings, as many across and down as the page needs, each row named if it has to be. */
export function rowsCard({
  rows,
  labels,
  px,
  ...words
}: Words & { rows: Cell[][]; labels?: string[]; px: number }) {
  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {rows.map((row, r) => (
          <div
            key={r}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              width: ART,
              height: TALL / rows.length,
            }}
          >
            {labels && (
              <div
                style={{
                  fontSize: 30,
                  color: MUTED,
                  marginBottom: 14,
                  marginLeft: (ART / row.length - px) / 2 + px / 12,
                }}
              >
                {labels[r]}
              </div>
            )}
            <div style={{ display: "flex" }}>
              {row.map((cell, c) => (
                <div
                  key={c}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: ART / row.length,
                  }}
                >
                  <img
                    src={drawing(cell, words.tone.ink, px)}
                    width={px}
                    height={px}
                    alt=""
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/**
 * This set's mark and another's, tile to tile, over rows of our drawings. The
 * other logo is the file the comparison page shows, in its own colours: the
 * two marks are what a reader of a feed recognises before any word.
 */
export async function versusCard({
  logo,
  rows,
  ...words
}: Words & { logo: string; rows: Cell[][] }) {
  const file = await readFile(path.join(process.cwd(), "public", logo))
  const tile = 216
  const mark = 116
  const px = 100
  const box = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: tile,
    height: tile,
    borderRadius: 52,
    background: "#f4f4f5",
  }

  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: ART,
          height: TALL,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            // In line with the outer edges of the drawings underneath.
            padding: `0 ${(ART / 4 - px) / 2}px`,
          }}
        >
          <div style={box}>
            <BrandMarkFlat size={mark} color={words.tone.ink} />
          </div>
          <div style={{ fontSize: 44, color: MUTED }}>vs</div>
          <div style={box}>
            <img
              src={`data:image/svg+xml;base64,${file.toString("base64")}`}
              width={mark}
              height={mark}
              style={{ objectFit: "contain" }}
              alt=""
            />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {rows.map((row, r) => (
            <div key={r} style={{ display: "flex" }}>
              {row.map((cell, c) => (
                <div
                  key={c}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: ART / row.length,
                  }}
                >
                  <img
                    src={drawing(cell, words.tone.ink, px)}
                    width={px}
                    height={px}
                    alt=""
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/** A drawing and the tag that puts it on a page, a row to an icon. */
export function tagsCard({ cells, ...words }: Words & { cells: Cell[] }) {
  const { ink } = words.tone

  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {cells.map((cell) => (
          <div
            key={cell.icon.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              width: ART - 40,
              height: TALL / cells.length,
            }}
          >
            <img
              src={drawing(cell, ink, 104)}
              width={104}
              height={104}
              alt=""
            />
            <div
              style={{
                display: "flex",
                fontSize: 70,
                letterSpacing: -2,
                color: ink,
              }}
            >
              <span style={{ opacity: 0.45 }}>{"<"}</span>
              <span>
                {cell.icon.name
                  .split("-")
                  .map((part) => part[0]!.toUpperCase() + part.slice(1))
                  .join("")}
              </span>
              <span style={{ opacity: 0.45, marginLeft: 14 }}>{"/>"}</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/**
 * A phone with one app open and its tab bar brought forward. The phone runs
 * off the bottom and the bar is drawn past its edges, because at the phone's
 * own scale the tabs are too small to read in a feed.
 */
export function phoneCard({
  title,
  rows,
  tabs,
  ...words
}: Words & {
  title: string
  rows: { cell: Cell; label: string; on: boolean }[]
  tabs: Cell[]
}) {
  const { ink } = words.tone
  const width = 452
  const bar = 136

  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div
        style={{
          position: "absolute",
          top: PAD - 16,
          right: PAD + (ART - width) / 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width,
          // Past the edge by more than the corner, so only the sides run off.
          height: H + 100,
          padding: "20px 26px",
          border: `14px solid ${ink}`,
          borderRadius: 80,
        }}
      >
        <div
          style={{ width: 116, height: 32, borderRadius: 16, background: ink }}
        />
        <div
          style={{
            alignSelf: "flex-start",
            margin: "16px 0 16px 8px",
            color: ink,
            fontSize: 48,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: "100%",
          }}
        >
          {rows.map(({ cell, label, on }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                height: 92,
                padding: "0 22px 0 18px",
                borderRadius: 32,
                background: tint(ink, 0.1),
                color: ink,
                fontSize: 34,
                letterSpacing: -0.5,
              }}
            >
              <img src={drawing(cell, ink, 60)} width={60} height={60} alt="" />
              <div style={{ flexGrow: 1, marginLeft: 16 }}>{label}</div>
              <div
                style={{
                  display: "flex",
                  justifyContent: on ? "flex-end" : "flex-start",
                  width: 76,
                  height: 44,
                  padding: 5,
                  borderRadius: 22,
                  background: on ? ink : tint(ink, 0.35),
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 17,
                    background: "#ffffff",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: PAD - 12,
          bottom: PAD - 12,
          display: "flex",
          // A white ring, so the phone's edge stops short of the bar.
          padding: 12,
          borderRadius: bar,
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: ART,
            height: bar,
            padding: "0 16px",
            borderRadius: bar,
            background: ink,
          }}
        >
          {tabs.map((cell, i) => (
            <div
              key={cell.icon.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: i ? 124 : 156,
                height: bar - 32,
                borderRadius: bar,
                background: i ? ink : "#ffffff",
              }}
            >
              <img
                src={drawing(cell, i ? "#ffffff" : ink, 72)}
                width={72}
                height={72}
                alt=""
              />
            </div>
          ))}
        </div>
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/** A question and the agent's answer, the drawing it picked in full colour. */
export function chatCard({
  ask,
  answer,
  agent,
  found,
  ...words
}: Words & { ask: string; answer: string; agent: Cell; found: Cell[] }) {
  const { ink } = words.tone
  const pad = 40
  const gap = 16
  const tile = (ART - 2 * pad - gap * (found.length - 1)) / found.length

  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: ART,
          height: TALL,
        }}
      >
        <div
          style={{
            alignSelf: "flex-end",
            padding: "26px 44px 30px",
            borderRadius: "48px 48px 12px 48px",
            background: ink,
            color: "#ffffff",
            fontSize: 52,
            letterSpacing: -1,
          }}
        >
          {ask}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            padding: pad,
            borderRadius: "48px 48px 48px 12px",
            background: tint(ink, 0.1),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              color: ink,
              fontSize: 52,
              letterSpacing: -1,
            }}
          >
            <img src={drawing(agent, ink, 84)} width={84} height={84} alt="" />
            {answer}
          </div>
          <div style={{ display: "flex", gap }}>
            {found.map((cell, i) => (
              <div
                key={cell.icon.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: tile,
                  height: tile,
                  borderRadius: 30,
                  background: i ? "#ffffff" : ink,
                }}
              >
                <img
                  src={drawing(cell, i ? ink : "#ffffff", 80)}
                  width={80}
                  height={80}
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}

/** A terminal: the command, a row to an entry, and the files it wrote. */
export function terminalCard({
  command,
  files,
  ...words
}: Words & { command: string[]; files: Cell[] }) {
  return new ImageResponse(
    <Frame>
      <Words {...words} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: ART,
          height: TALL,
          padding: 44,
          borderRadius: 48,
          background: words.tone.ink,
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", gap: 14 }}>
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                background: "#ffffff",
                opacity: 0.4,
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 46,
            letterSpacing: -1,
            lineHeight: 1.3,
          }}
        >
          {command.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {files.map((cell) => (
            <div
              key={cell.icon.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              <img
                src={drawing(cell, "#ffffff", 120)}
                width={120}
                height={120}
                alt=""
              />
              <div style={{ fontSize: 30, opacity: 0.7 }}>
                {`${cell.icon.name}.svg`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>,
    LINK_CARD_SIZE
  )
}
