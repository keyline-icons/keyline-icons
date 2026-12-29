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
      <path d="M6 1L16 1C18.2091 1 20 2.7909 20 5L20 11C20 11.5523 19.5523 12 19 12L13 12C11.3431 12 10 13.3431 10 15L10 22C10 22.5523 9.5523 23 9 23L5 23C3.3431 23 2 21.6569 2 20L2 5C2 2.7909 3.7909 1 6 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 11L19 5C19 3.3431 17.6569 2 16 2L6 2C4.3431 2 3 3.3431 3 5L3 20M9 22L5 22C3.8954 22 3 21.1046 3 20C3 18.8954 3.8954 18 5 18L9 18M7 6L7 14M17 22C15.175 20.4846 13 19.1806 13 17.2361C13 16.0011 14.0745 15 15.4 15C16 15 16.537 15.2123 17 15.5833C17.463 15.2123 18 15 18.6 15C19.9255 15 21 16.0011 21 17.2361C21 19.1806 18.825 20.4846 17 22Z"/>
    </svg>
  )
}
