import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M6 1L16 1C18.2091 1 20 2.7909 20 5L20 11C20 11.5523 19.5523 12 19 12L13 12C11.3431 12 10 13.3431 10 15L10 22C10 22.5523 9.5523 23 9 23L5 23C3.3431 23 2 21.6569 2 20L2 5C2 2.7909 3.7909 1 6 1ZM5 19C4.4477 19 4 19.4477 4 20C4 20.5523 4.4477 21 5 21L10 21L10 19ZM7 5C6.4477 5 6 5.4477 6 6L6 14C6 14.5523 6.4477 15 7 15C7.5523 15 8 14.5523 8 14L8 6C8 5.4477 7.5523 5 7 5Z" fill="currentColor" stroke="none"/>
      <path d="M17 22C15.175 20.4846 13 19.1806 13 17.2361C13 16.0011 14.0745 15 15.4 15C16 15 16.537 15.2123 17 15.5833C17.463 15.2123 18 15 18.6 15C19.9255 15 21 16.0011 21 17.2361C21 19.1806 18.825 20.4846 17 22Z"/>
    </svg>
  )
}
