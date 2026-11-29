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
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 3L21 3L21 21L3 21L3 3Z"/>
      <path d="M13 15C13 15.8282 12.6631 16.5795 12.1213 17.1213C11.5795 17.6631 10.8282 18 10 18C8.3431 18 7 16.6569 7 15C7 13.3431 8.3431 12 10 12C10.3506 12 10.6872 12.0601 11 12.1707L11 8C11 7.448 11.2249 6.9466 11.5858 6.5858C11.9466 6.2249 12.448 6 13 6C13.5305 6 14.0392 6.2108 14.4142 6.5858L16.7071 8.8787C16.8946 9.0662 17 9.3206 17 9.5858L17 13L15 13L15 10L13 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
