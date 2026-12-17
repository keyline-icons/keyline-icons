import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Dishwasher({ size = 24, ...props }: IconProps) {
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
      <path d="M4 2L20 2L20 22L4 22L4 2ZM4 6H20M9.6 13.2L12 10L14.4 13.2C14.7895 13.7193 15 14.3509 15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 14.3509 9.2105 13.7193 9.6 13.2Z"/>
    </svg>
  )
}
