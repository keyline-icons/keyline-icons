import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cleaver({ size = 24, ...props }: IconProps) {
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
      <path d="M2 18.5012L14.401 3L22 9.0792C21.2658 13.1986 18.2044 17.0252 14.3467 18.6458L9.8712 15.0654L5.1235 21ZM6.7477 12.5666L9.8712 15.0654"/>
      <path d="M16.0257 8.6223C16.0257 9.1745 15.578 9.6223 15.0257 9.6223C14.4734 9.6223 14.0257 9.1745 14.0257 8.6223C14.0257 8.07 14.4734 7.6223 15.0257 7.6223C15.578 7.6223 16.0257 8.07 16.0257 8.6223Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
