import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Wardrobe({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 2L21 2L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 2L13 2L13 14L21 14L21 16L3 16L3 14L11 14L11 2ZM7 7L9 7L9 11L7 11L7 7ZM15 7L17 7L17 11L15 11L15 7ZM6 21L8 21L8 23L6 23L6 21ZM16 21L18 21L18 23L16 23L16 21Z" fill="currentColor" stroke="none"/>
      <path d="M1 2L23 2"/>
    </svg>
  )
}
