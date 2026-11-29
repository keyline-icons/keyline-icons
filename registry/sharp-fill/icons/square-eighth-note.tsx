import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareEighthNote({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2ZM13 15L13 8L15 10L15 13L17 13L17 9.5858C17 9.3206 16.8946 9.0662 16.7071 8.8787L14.4142 6.5858C14.0392 6.2108 13.5305 6 13 6C12.448 6 11.9466 6.2249 11.5858 6.5858C11.2249 6.9466 11 7.448 11 8L11 12.1707C10.6872 12.0601 10.3506 12 10 12C8.3431 12 7 13.3431 7 15C7 16.6569 8.3431 18 10 18C10.8282 18 11.5795 17.6631 12.1213 17.1213C12.6631 16.5795 13 15.8282 13 15Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
