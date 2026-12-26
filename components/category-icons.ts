import type { ComponentType } from "react"

import {
  ArrowRight,
  BarChart,
  Bed,
  Bird,
  Bold,
  Bot,
  Box,
  Boy,
  Check,
  ChevronRight,
  Circle,
  Clock,
  Coffee,
  Command,
  Cursor,
  DiagramProject,
  Divide,
  Eraser,
  FaceSmile,
  File,
  FlaskConical,
  GitBranch,
  Globe,
  GraduationCap,
  Leaf,
  Lungs,
  Mail,
  MapPin,
  Menu,
  Palette,
  PanelLeft,
  Peace,
  Plane,
  Play,
  Scale,
  Shapes,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Star,
  Sun,
  Trophy,
  User,
  Venus,
  Wallet,
  Wrench,
} from "@/components/icons"
import { OTHER_CATEGORY } from "@/lib/icon-taxonomy"

/**
 * A glyph for each category, so a row on the rail is also a sample of what it
 * contains. The labels and patterns themselves live in `lib/icon-taxonomy`,
 * which the preview panel reads too.
 *
 * Out of `icon-browser.tsx` since 22 Dec 2026, when the homepage and the grid
 * began linking the category pages. Those links are drawn on the server, the
 * rail in the browser, and one shelf drawn two ways on one page is two shelves.
 * `pipeline/lib/taxonomy.mjs` and `check-categories.mjs` read this file as text,
 * so the two names below and the one row to a line are load-bearing.
 */
export const CATEGORY_ICONS: Record<
  string,
  ComponentType<{ className?: string }>
> = {
  // Kept while the shelf is empty. The review row is opened and closed in
  // `icon-taxonomy.ts` once a batch, and the label comes back with it; dropping
  // the entry here would make reopening a two-file edit, which is the thing
  // that row's own comment exists to avoid.
  New: Star,
  // Opened 26 Dec 2026 (4.1.0). The plain box: most of the shelf is that box with something done to it, and at 16px
  // it is a solid where the axes are three sticks.
  "3D": Box,
  Arrows: ArrowRight,
  "Chevrons & Carets": ChevronRight,
  Git: GitBranch,
  Files: File,
  Time: Clock,
  Mail: Mail,
  Commerce: ShoppingCart,
  // Split off Commerce on 9 Sep 2026. The wallet rather than a currency mark:
  // the rail is read at 16px and a $ there is a letter, not a picture.
  Finance: Wallet,
  Maps: MapPin,
  // Its own bed rather than a house: the rail is read at 16px, and the roof
  // glyph already stands for Web.
  Home: Bed,
  Media: Play,
  Charts: BarChart,
  Diagrams: DiagramProject,
  Emoji: FaceSmile,
  Devices: Smartphone,
  Pointers: Cursor,
  Layout: PanelLeft,
  Users: User,
  // Opened 14 Sep 2026. The boy rather than a baby: at 16px the rail wants the
  // face with the most to read, and a bald dome is a circle.
  People: Boy,
  Gender: Venus,
  Actions: Check,
  // Every label in CATEGORIES needs a row here, including the ones added since:
  // the rail maps before it filters, so a label with a count and no icon renders
  // <undefined /> and takes the whole browser down rather than dropping a row.
  Controls: SlidersHorizontal,
  // The formatting shelf, added with the batch that created it. Without this row
  // the rail rendered <undefined /> and /icons answered 500 — which is the
  // failure the comment above is about, arriving the very next time a label was.
  Text: Bold,
  Weather: Sun,
  Shapes: Shapes,
  // A shelf of one, split off Sport on 9 Sep 2026. Its own drawing on the rail
  // rather than the trophy: the row is the mortarboard and nothing else.
  Education: GraduationCap,
  Sport: Trophy,
  // The two shelves the food and art batch opened. The mug and the palette are
  // the drawings that read at 16px; a cake is candles at that size and a brush
  // is a stick.
  "Food & Drink": Coffee,
  Art: Palette,
  Tools: Wrench,
  // Opened 11 Sep 2026 beside Tools. Its own drawing on the rail rather than a
  // borrowed pencil, the same call `Education` made with the mortarboard.
  Stationery: Eraser,
  Web: Globe,
  // The three shelves batch D opened, 12 Sep 2026.
  Transport: Plane,
  Nature: Leaf,
  Animals: Bird,
  // The three shelves batch B opened, 13 Sep 2026.
  AI: Bot,
  Science: FlaskConical,
  Health: Lungs,
  // The two shelves the symbol batch opened, 22 Sep 2026. The division sign
  // rather than the equals, which at 16px is two bars and reads as the menu.
  Math: Divide,
  Keyboard: Command,
  // Opened 5 Oct 2026 (1.7.0). The balance rather than the gavel: at 16px the
  // mallet is a diagonal stick, and the pans are the mark people know.
  Law: Scale,
  // Opened 24 Nov 2026 (3.0.0). The peace sign rather than the yin and yang: at 16px its three strokes in
  // the ring still read, where the yin and yang's two dots are specks.
  Symbols: Peace,
  [OTHER_CATEGORY]: Circle,
}

/** The row that is not a category: everything. */
export const ALL_ICON = Menu
