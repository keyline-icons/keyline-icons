<img src="https://keylineicons.com/icon.svg" width="56" height="56" alt="Keyline Icons logo">

# @keyline-icons/cli

Search [Keyline Icons](https://keylineicons.com) and copy them into your project
from the terminal. No install, no dependencies, no network.

```bash
npx @keyline-icons/cli search arrow
npx @keyline-icons/cli add circle-arrow-down bell --out src/icons
npx @keyline-icons/cli show check > check.svg
```

## Commands

| | |
| --- | --- |
| `search <query>` | Find icons by name, ranked |
| `show <name>` | Print one icon's SVG to stdout |
| `add <name...>` | Write icons into a directory |
| `list` | Print every icon name |

| Option | |
| --- | --- |
| `-s, --style <s>` | `stroke`, `two-tone`, `duotone` or `fill`. Default `stroke`. |
| `-c, --corners <c>` | `regular` or `sharp`. Default `regular`. |
| `-o, --out <dir>` | Where `add` writes. Default `./icons`. |
| `-l, --limit <n>` | Max results for `search`. Default 25. |

## It pipes

`show` and `list` write only their payload to stdout. Counts, headings and
hints go to stderr, so redirecting gets you a file rather than a file with a
banner stuck to the top:

```bash
keyline-icons show check > check.svg
keyline-icons list | grep chart
keyline-icons show mail --style fill | pbcopy
```

Colour is switched off automatically when stdout is not a terminal.

## Notes

**`add` resolves every name before writing any of them.** A typo in the third of
five leaves nothing on disk, rather than two files and an error.

**Every icon has all four styles, rounded and sharp.** A filled style fills the
drawing's own enclosed area or its square or circle container. `bar-chart` is
three open strokes with neither, so its fill is the same as its stroke.

**`search` puts the best answer first.** The icon that was named, then a plain
icon the word means, then the longer names around it: `close` starts with `x`.

**Typos resolve.** `chekc` suggests `check`; `arow` suggests the `arrow-*`
family, even though there is no bare `arrow` icon.

## Custom icons

Need icons the set does not have, drawn for your own product?
[Custom sets](https://keylineicons.com/custom?ref=npm) are drawn on the same
grid and delivered as SVG, a Figma file and a React package.

## Licence

MIT.
