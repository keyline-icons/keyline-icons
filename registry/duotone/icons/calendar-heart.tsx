import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CalendarHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M10 21L6 21C4.3431 21 3 19.6569 3 18L3 8C3 6.3431 4.3431 5 6 5L18 5C19.6569 5 21 6.3431 21 8L21 10M7 11L11 11M8 3L8 7M16 3L16 7" strokeOpacity="0.4"/>
      <path d="M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z" fill="currentColor" stroke="none"/>
      <path d="M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z"/>
    </svg>
  )
}
