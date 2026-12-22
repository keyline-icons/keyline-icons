<img src="https://keylineicons.com/icon.svg" width="56" height="56" alt="Keyline Icons logo">

# @keyline-icons/mcp

An MCP server for [Keyline Icons](https://keylineicons.com). Lets an agent
search the set, read an icon's SVG, and get the right React import, without
guessing at names.

## Install

Claude Code:

```bash
claude mcp add keyline-icons -- npx -y @keyline-icons/mcp
```

Anything else that speaks MCP over stdio:

```json
{
  "mcpServers": {
    "keyline-icons": {
      "command": "npx",
      "args": ["-y", "@keyline-icons/mcp"]
    }
  }
}
```

No API key, no network. The whole set ships inside the package.

## Tools

| Tool | What it does |
| --- | --- |
| `describe_set` | Counts, styles, and what each style does with a drawing. Worth calling first. |
| `search_icons` | Find icons by name or by what they are for, the best one first. |
| `get_icon` | Full SVG source for one name, style and corner treatment, `regular` or `sharp`. |
| `get_react_usage` | The import line and JSX from `@keyline-icons/react`, sharp entry points included. |

## Why the tools are shaped this way

**Names are guessable but not obvious.** Compounds read base-first, so a mail
icon with a tick is `mail-check` and not `check-mail`, and containers are
prefixes: `square-arrow-down`. `search_icons` puts the icon that was named
first, then a plain icon the word means, then the longer names around it, so
`check` returns `check` before everything built on it and `close` returns `x`.
When more match than fit, the answer says how many there are.

**Every icon has all four styles, rounded and sharp.** Asking for a style never
misses. A filled style fills the drawing's own enclosed area or its square or
circle container. `bar-chart` is three open strokes with neither, so its fill
is the same as its stroke.

**Typos resolve in one turn.** A name that misses is held against every name and
against the first word of every name, so `chekc` suggests `check` and `arow`
suggests the `arrow-*` family even though there is no bare `arrow` icon.

## Custom icons

Need icons the set does not have, drawn for your own product?
[Custom sets](https://keylineicons.com/custom?ref=npm) are drawn on the same
grid and delivered as SVG, a Figma file and a React package.

## Licence

MIT.
