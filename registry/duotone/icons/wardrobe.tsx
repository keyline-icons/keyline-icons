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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 2L21 2L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 2L13 2L13 14L21 14L21 16L3 16L3 14L11 14L11 2ZM9 8L9 10C9 10.5523 8.5523 11 8 11C7.4477 11 7 10.5523 7 10L7 8C7 7.4477 7.4477 7 8 7C8.5523 7 9 7.4477 9 8ZM17 8L17 10C17 10.5523 16.5523 11 16 11C15.4477 11 15 10.5523 15 10L15 8C15 7.4477 15.4477 7 16 7C16.5523 7 17 7.4477 17 8ZM6 21L8 21L8 22C8 22.5523 7.5523 23 7 23C6.4477 23 6 22.5523 6 22L6 21ZM16 21L18 21L18 22C18 22.5523 17.5523 23 17 23C16.4477 23 16 22.5523 16 22L16 21Z" fill="currentColor" stroke="none"/>
      <path d="M2 2L22 2"/>
    </svg>
  )
}
