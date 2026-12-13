import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CanvasSize({ size = 24, ...props }: IconProps) {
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
      <path d="M2 10C2 7.7909 3.7909 6 6 6L14 6C16.2091 6 18 7.7909 18 10L18 18C18 20.2091 16.2091 22 14 22L6 22C3.7909 22 2 20.2091 2 18L2 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 10C3 8.3431 4.3431 7 6 7L14 7C15.6569 7 17 8.3431 17 10L17 18C17 19.6569 15.6569 21 14 21L6 21C4.3431 21 3 19.6569 3 18L3 10Z"/>
      <path d="M3 2C3.5523 2 4 2.4477 4 3C4 3.5523 3.5523 4 3 4C2.4477 4 2 3.5523 2 3C2 2.4477 2.4477 2 3 2ZM7.5 2C8.0523 2 8.5 2.4477 8.5 3C8.5 3.5523 8.0523 4 7.5 4C6.9477 4 6.5 3.5523 6.5 3C6.5 2.4477 6.9477 2 7.5 2ZM12 2C12.5523 2 13 2.4477 13 3C13 3.5523 12.5523 4 12 4C11.4477 4 11 3.5523 11 3C11 2.4477 11.4477 2 12 2ZM16.5 2C17.0523 2 17.5 2.4477 17.5 3C17.5 3.5523 17.0523 4 16.5 4C15.9477 4 15.5 3.5523 15.5 3C15.5 2.4477 15.9477 2 16.5 2ZM21 2C21.5523 2 22 2.4477 22 3C22 3.5523 21.5523 4 21 4C20.4477 4 20 3.5523 20 3C20 2.4477 20.4477 2 21 2ZM21 6.5C21.5523 6.5 22 6.9477 22 7.5C22 8.0523 21.5523 8.5 21 8.5C20.4477 8.5 20 8.0523 20 7.5C20 6.9477 20.4477 6.5 21 6.5ZM21 11C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13C20.4477 13 20 12.5523 20 12C20 11.4477 20.4477 11 21 11ZM21 15.5C21.5523 15.5 22 15.9477 22 16.5C22 17.0523 21.5523 17.5 21 17.5C20.4477 17.5 20 17.0523 20 16.5C20 15.9477 20.4477 15.5 21 15.5ZM21 20C21.5523 20 22 20.4477 22 21C22 21.5523 21.5523 22 21 22C20.4477 22 20 21.5523 20 21C20 20.4477 20.4477 20 21 20Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
