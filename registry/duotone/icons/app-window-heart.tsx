import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AppWindowHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M10 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 10" strokeOpacity="0.4"/>
      <path d="M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z" fill="currentColor" stroke="none"/>
      <path d="M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z"/>
    </svg>
  )
}
