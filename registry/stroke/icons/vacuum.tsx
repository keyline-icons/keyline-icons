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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 21L7 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11M22 18C22 19.6569 20.6569 21 19 21C17.3431 21 16 19.6569 16 18C16 16.3431 17.3431 15 19 15C20.6569 15 22 16.3431 22 18ZM16.17 19L13 19C11.8954 19 11 18.1046 11 17L11 14C11 12.3431 12.3431 11 14 11L20 11C21.1046 11 22 11.8954 22 13L22 18"/>
    </svg>
  )
}
