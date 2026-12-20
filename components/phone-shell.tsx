import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Brushed titanium. The alternating light and dark stops are what sell it: a
 * single flat grey reads as cardboard no matter how good the radius is.
 */
export const PHONE_RAIL =
  "bg-[linear-gradient(155deg,#f4f4f6_0%,#b6b6bd_13%,#e9e9ed_27%,#98989f_44%,#dededf_60%,#a5a5ac_78%,#f1f1f3_100%)]"

/**
 * An iPhone without its screen. Three shells, like the device: a brushed
 * titanium rail, the black bezel inside it, then the glass, which is whatever
 * is passed in. One flat slab never reads as a phone. The giveaway is the metal
 * catching light along the edge.
 */
export function PhoneShell({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[3.3rem] p-[4px] ring-1 ring-black/20",
        PHONE_RAIL
      )}
    >
      <div className="rounded-[3.15rem] bg-black p-[9px]">{children}</div>
    </div>
  )
}
