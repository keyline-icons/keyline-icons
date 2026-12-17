import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Transcript({ size = 24, ...props }: IconProps) {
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
      <path d="M14 2C14 1.4477 14.4477 1 15 1L18 1C20.2091 1 22 2.7909 22 5L22 19C22 21.2091 20.2091 23 18 23L10 23C7.7909 23 6 21.2091 6 19L6 12C6 11.4477 6.4477 11 7 11L13 11C13.5523 11 14 10.5523 14 10L14 2ZM11 13C10.4477 13 10 13.4477 10 14C10 14.5523 10.4477 15 11 15L15 15C15.5523 15 16 14.5523 16 14C16 13.4477 15.5523 13 15 13L11 13ZM11 17C10.4477 17 10 17.4477 10 18C10 18.5523 10.4477 19 11 19L17 19C17.5523 19 18 18.5523 18 18C18 17.4477 17.5523 17 17 17L11 17Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M3 3.5L3 6.5M7 2L7 8M11 3.5L11 6.5"/>
    </svg>
  )
}
