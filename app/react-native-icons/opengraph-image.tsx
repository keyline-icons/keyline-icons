import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  named,
  SITE_CARD_ALT,
} from "@/components/link-card"
import { phoneCard } from "@/components/page-card"
import { loadIcons } from "@/lib/icons"

/** The React Native page's card: a home app on a phone, all four styles in use. */
export const alt = SITE_CARD_ALT
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default async function Image() {
  const icons = await loadIcons()
  const [light, heat] = named(icons, ["lamp-ceiling", "heater"])

  return phoneCard({
    tone: KEYLINE,
    head: ["React Native", "icons"],
    tail: ["in four", "styles"],
    title: "My home",
    rows: [
      { cell: { icon: light!, style: "two-tone" }, label: "Lights", on: true },
      {
        cell: { icon: heat!, style: "duotone" },
        label: "Heating",
        on: false,
      },
    ],
    // The open tab filled, the rest in outline: what the styles are for.
    tabs: named(icons, ["house", "calendar", "bell", "user"]).map(
      (icon, i) => ({ icon, style: i ? "stroke" : "fill" })
    ),
  })
}
