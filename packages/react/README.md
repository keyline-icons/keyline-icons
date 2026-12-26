<img src="https://keylineicons.com/icon.svg" width="56" height="56" alt="Keyline Icons logo">

# @keyline-icons/react

2,819 icons on one 24×24 grid, as React components. Built for shadcn/ui, free
under MIT.

[keylineicons.com](https://keylineicons.com) to browse the full set.

```bash
npm i @keyline-icons/react
```

```tsx
import { ArrowUpRight, Check, Menu } from "@keyline-icons/react"

export function Example() {
  return (
    <>
      <Check className="size-4" />
      <ArrowUpRight size={16} />
      <Menu strokeWidth={1.5} />
    </>
  )
}
```

## Props

Every icon takes the standard `SVGProps<SVGSVGElement>` plus `size`:

| Prop | Default | Notes |
| --- | --- | --- |
| `size` | `24` | Sets both `width` and `height`. Takes a number or a CSS length. |
| `strokeWidth` | `2` | The set is drawn at 2 on a 24 grid. |
| `fill` | `none` | `fill="currentColor"` fills a closed drawing, `Star` or `Heart`. |
| `className` | | Tailwind's `size-*` overrides `size`, since it wins on specificity. |
| `ref` | | Reaches the `<svg>`, on React 18 as on 19. |

Colour comes from `currentColor`, so the icons inherit whatever `text-*` is in
scope. There is no provider, no context and no theme object.

## Notes

**Four styles, two corner treatments, eight entry points.**

```tsx
import { Bell } from "@keyline-icons/react"          // stroke,  2,819 icons
import { Bell } from "@keyline-icons/react/two-tone" // two-tone, 2,819 icons
import { Bell } from "@keyline-icons/react/duotone"  // duotone, 2,819 icons
import { Bell } from "@keyline-icons/react/fill"     // fill,    2,819 icons

import { Bell } from "@keyline-icons/react/sharp"           // the same four,
import { Bell } from "@keyline-icons/react/sharp/two-tone"  // cut sharp,
import { Bell } from "@keyline-icons/react/sharp/duotone"  // with butt caps and
import { Bell } from "@keyline-icons/react/sharp/fill"     // square corners
```

Sharp covers exactly the names the rounded entry point beside it does, and the
export is called the same thing in both, so switching a file over is a change
to the import path and nothing else.

Separate imports rather than one component with a `weight` prop, so an app
ships only the styles it imports. Since 1.0.0 all four cover every name.
`two-tone` is what `/duotone` exported until 0.9.0, the outline over a 40%
plate; `/duotone` now has no outline, a grey body with the detail at full
strength. If you imported `/duotone` before 1.0.0 and want the old look, change
the path to `/two-tone`.

**Every icon also answers to its name plus `Icon`.** `CheckIcon` is `Check`, the
same component rather than a copy, in every entry point. It is the form
shadcn/ui's own components import.

**A shadcn/ui project imports from `/shadcn`.** It carries every icon name
shadcn/ui's components and blocks import, bare and with `Icon`, each pointing at the drawing that stands for it here, including the ones the
set spells differently: `Loader2Icon` is `LoaderCircle`, `TrashIcon` is `Bin`.
So a project from shadcn/create switches with one find-and-replace on the
import path, and nothing else:

```tsx
import { ChevronDownIcon, Loader2Icon } from "@keyline-icons/react/shadcn"
import { ChevronDownIcon, Loader2Icon } from "@keyline-icons/react/sharp/shadcn"
```

The names are the same bindings as the drawings, so the entry point adds
nothing to a bundle. The `LucideIcon` and `LucideProps` types its blocks import
come from there too.

**Each icon carries its own root attributes** rather than inheriting a shared
preset. Some drawings are solid by definition, `square-half` and the other
fraction sectors among them, and forcing a stroke onto those paints an outline
over every knockout.

**`sideEffects: false` and ESM.** Named imports from the single entry point
tree-shake in any modern bundler, so an app importing three icons ships three.

**One path per icon, for dev servers.** Tree-shaking happens in production
builds only. A dev server serves the whole module a component imports, so
`import { Check } from "@keyline-icons/react"` in a Client Component loads
every stroke drawing into the browser, several megabytes, to show one. Each
drawing also has a module of its own, under the style it belongs to:

```tsx
import { Check } from "@keyline-icons/react/icons/check"
import { Folder } from "@keyline-icons/react/duotone/icons/folder"
import { Bell } from "@keyline-icons/react/sharp/fill/icons/bell"
```

The file is the icon's name as the site spells it, `circle-check` for
`CircleCheck`, and exports the drawing, its `Icon` twin and a default. The
paths are the same as `@keyline-icons/react-native`'s. A production build ships
the same bytes either way, and a Server Component sends the browser markup
rather than the module, so the root import is fine in both. Names renamed since
1.0 keep working from the style imports, not from a path of their own.

**Generated, not written.** The components come from `icons/stroke/*.svg` via
`pipeline/build-react.mjs`, which emits this package and the site's own module
in one pass so the two cannot drift.

## Custom icons

Need icons the set does not have, drawn for your own product?
[Custom sets](https://keylineicons.com/custom?ref=npm) are drawn on the same
grid and delivered as SVG, a Figma file and a React package.

## Licence

MIT. Use them in anything, commercial included, without attribution. The licence
does not grant rights in the name "Keyline Icons".
