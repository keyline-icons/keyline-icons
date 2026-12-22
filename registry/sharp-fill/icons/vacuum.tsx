import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Vacuum({ size = 24, ...props }: IconProps) {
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
      <path d="M11 20L15.5351 20C16.2267 21.1956 17.5194 22 19 22C21.2092 22 23 20.2092 23 18L23 11C23 10.4477 22.5523 10 22 10L11 10C10.4477 10 10 10.4477 10 11L10 19C10 19.5523 10.4477 20 11 20ZM21 18C21 19.1046 20.1046 20 19 20C17.8954 20 17 19.1046 17 18C17 16.8954 17.8954 16 19 16C20.1046 16 21 16.8954 21 18Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1 21L8 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11"/>
    </svg>
  )
}
