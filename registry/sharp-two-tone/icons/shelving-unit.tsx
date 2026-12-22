import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShelvingUnit({ size = 24, ...props }: IconProps) {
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
      <path d="M8 7L8 11C8 11.5523 8.4477 12 9 12L14 12C14.5523 12 15 11.5523 15 11L15 7C15 6.4477 14.5523 6 14 6L9 6C8.4477 6 8 6.4477 8 7ZM16 17C16 18.6569 14.6569 20 13 20C11.3431 20 10 18.6569 10 17C10 15.3431 11.3431 14 13 14C14.6569 14 16 15.3431 16 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1 3L23 3M1 11L23 11M1 19L23 19M5 3L5 22M19 3L19 22M9 11L9 7L14 7L14 11M15 17C15 18.1046 14.1046 19 13 19C11.8954 19 11 18.1046 11 17C11 15.8954 11.8954 15 13 15C14.1046 15 15 15.8954 15 17Z"/>
    </svg>
  )
}
