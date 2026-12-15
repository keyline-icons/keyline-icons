import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BrickWallFlame({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9.5 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 7M3 9L14.5 9M3 15L9 15M12 3L12 9M7 9L7 15M19 11C19 12.0819 19.3509 13.1345 20 14C20.6491 14.8655 21 15.9182 21 17C21 19.2092 19.2092 21 17 21C14.7909 21 13 19.2092 13 17C13 16.4159 13.1279 15.8389 13.3748 15.3096C13.4569 15.1334 13.6336 15.0209 13.8279 15.0209C14.1041 15.0209 14.3279 15.2447 14.3279 15.5209C14.3279 15.6086 14.3048 15.6949 14.261 15.7709C14.1732 15.9229 14.127 16.0953 14.127 16.2709C14.127 16.8231 14.5747 17.2709 15.127 17.2709C15.6793 17.2709 16.127 16.8231 16.127 16.2709C16.127 14.1399 17.2091 12.1548 19 11Z"/>
    </svg>
  )
}
