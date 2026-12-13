import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M16 2L21 2C21.5523 2 22 2.4477 22 3L22 8C22 8.5523 21.5523 9 21 9L16 9C15.4477 9 15 8.5523 15 8L15 3C15 2.4477 15.4477 2 16 2ZM3 15L8 15C8.5523 15 9 15.4477 9 16L9 21C9 21.5523 8.5523 22 8 22L3 22C2.4477 22 2 21.5523 2 21L2 16C2 15.4477 2.4477 15 3 15Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M16 3L21 3L21 8L16 8L16 3ZM3 16L8 16L8 21L3 21L3 16ZM3.9372 15.9989C2.2207 12.538 2.9044 8.3677 5.636 5.636C8.3677 2.9044 12.538 2.2207 15.9989 3.9372M20.0628 8.0011C21.7793 11.462 21.0956 15.6323 18.364 18.364C15.6323 21.0956 11.462 21.7793 8.0011 20.0628"/>
    </svg>
  )
}
