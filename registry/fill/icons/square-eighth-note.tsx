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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18ZM13 15L13 8L14.7071 9.7071C14.8009 9.8009 14.8741 9.9113 14.9239 10.0315C14.9737 10.1518 15 10.2816 15 10.4142L15 12C15 12.5523 15.4477 13 16 13C16.5523 13 17 12.5523 17 12L17 10.4142C17 10.0164 16.921 9.6267 16.7716 9.2662C16.6223 8.9057 16.4026 8.5742 16.1213 8.2929L14.4142 6.5858C14.0392 6.2108 13.5305 6 13 6C12.448 6 11.9466 6.2249 11.5858 6.5858C11.2249 6.9466 11 7.448 11 8L11 12.1707C10.6872 12.0601 10.3506 12 10 12C8.3431 12 7 13.3431 7 15C7 16.6569 8.3431 18 10 18C10.8282 18 11.5795 17.6631 12.1213 17.1213C12.6631 16.5795 13 15.8282 13 15Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
