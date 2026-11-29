import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Student({ size = 24, ...props }: IconProps) {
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
      <path d="M4 4.5L12 2L20 4.5L12 7ZM14.4299 6.2406C14.8005 6.7524 15 7.3681 15 8C15 9.6569 13.6569 11 12 11C10.3431 11 9 9.6569 9 8C9 7.3681 9.1995 6.7524 9.5701 6.2406M11 15L13 15C16.3137 15 19 17.6863 19 21L19 22L5 22L5 21C5 17.6863 7.6863 15 11 15ZM4 4.5L4 11.5" fill="none"/>
    </svg>
  )
}
