import {
  KEYLINE,
  LINK_CARD_SIZE,
  LINK_CARD_TYPE,
  pictureCard,
} from "@/components/link-card"

/** The everyday apps' card: the site's words, and the page's phones and desktops laid out beside them. */
export const alt =
  "YouTube, Spotify, WhatsApp, Instagram, Google Maps and more, on phones and desktops, with every icon from Keyline Icons"
export const size = LINK_CARD_SIZE
export const contentType = LINK_CARD_TYPE

export default function Image() {
  return pictureCard({
    tone: KEYLINE,
    head: ["Your everyday", "apps, redrawn"],
    tail: ["four free", "styles"],
    picture: { src: "/apps/card.png", width: 900 },
  })
}
