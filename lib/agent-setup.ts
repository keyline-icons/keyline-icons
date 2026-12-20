import { MCP_PACKAGE } from "@/lib/icon-code"

/**
 * How a coding agent is given the set, for `/mcp`, `/install` and
 * `/llms.txt`. Three surfaces print these lines, so they are written once.
 *
 * Each client's line was read off that client's own documentation on
 * 20 Dec 2026 rather than carried from one to the next: Claude Code and Codex
 * take the same command after `--`, and Cursor reads `mcpServers` out of
 * `.cursor/mcp.json`. A client is listed by name only when its own docs say
 * how, and everything else shares the last block, which is the shape most of
 * them read.
 */

/** The name the server goes by inside a client. */
export const MCP_SERVER = "keyline-icons"

const RUN = `npx -y ${MCP_PACKAGE}`

export const MCP_JSON = JSON.stringify(
  {
    mcpServers: {
      [MCP_SERVER]: { command: "npx", args: ["-y", MCP_PACKAGE] },
    },
  },
  null,
  2
)

export type AgentClient = {
  id: string
  name: string
  /** What to do with the block: run it, or which file it goes in. */
  how: string
  code: string
}

export const AGENT_CLIENTS: readonly AgentClient[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    how: "Run this in your project.",
    code: `claude mcp add ${MCP_SERVER} -- ${RUN}`,
  },
  {
    id: "codex",
    name: "Codex",
    how: "Run this once. Codex keeps it in its own config file.",
    code: `codex mcp add ${MCP_SERVER} -- ${RUN}`,
  },
  {
    id: "cursor",
    name: "Cursor",
    how: "Put this in .cursor/mcp.json in your project, or in ~/.cursor/mcp.json for every project.",
    code: MCP_JSON,
  },
  {
    id: "other",
    name: "Any other client",
    how: "Any client that starts local MCP servers takes the same command. Most read it in this shape.",
    code: MCP_JSON,
  },
]

/** The server's four tools, in the order an agent tends to reach for them. */
export const MCP_TOOLS = [
  {
    name: "describe_set",
    does: "Says what the set covers: how many icons, which styles, and how names are built.",
  },
  {
    name: "search_icons",
    does: "Finds icons by name or by what people call them, and says which styles each one has.",
  },
  {
    name: "get_icon",
    does: "Returns the full SVG of one icon, in any style, rounded or sharp.",
  },
  {
    name: "get_react_usage",
    does: "Returns the import line and the JSX for one icon in React.",
  },
] as const

/**
 * What the server answers when an agent searches `trash`, drawn on `/mcp`.
 * The word is not in any of the names, which is the point of the example.
 * `as const` and the suffix are what `pipeline/check-demos.mjs` looks for, so
 * a rename fails the build rather than blanking a tile.
 */
export const MCP_EXAMPLE_ICON_NAMES = [
  "bin",
  "bin-2",
  "bin-x",
  "bin-off",
] as const
