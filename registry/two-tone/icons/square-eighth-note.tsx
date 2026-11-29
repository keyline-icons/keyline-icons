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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 3H18C19.6569 3 21 4.34315 21 6V18C21 19.6569 19.6569 21 18 21H6C4.34315 21 3 19.6569 3 18V6C3 4.34315 4.34315 3 6 3Z"/>
      <path d="M13 15C13 15.8282 12.6631 16.5795 12.1213 17.1213C11.5795 17.6631 10.8282 18 10 18C8.3431 18 7 16.6569 7 15C7 13.3431 8.3431 12 10 12C10.3506 12 10.6872 12.0601 11 12.1707L11 8C11 7.448 11.2249 6.9466 11.5858 6.5858C11.9466 6.2249 12.448 6 13 6C13.5305 6 14.0392 6.2108 14.4142 6.5858L16.1213 8.2929C16.4026 8.5742 16.6223 8.9057 16.7716 9.2662C16.921 9.6267 17 10.0164 17 10.4142L17 12C17 12.5523 16.5523 13 16 13C15.4477 13 15 12.5523 15 12L15 10.4142C15 10.2816 14.9737 10.1518 14.9239 10.0315C14.8741 9.9113 14.8009 9.8009 14.7071 9.7071L13 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
