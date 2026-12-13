import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Reframe({ size = 24, ...props }: IconProps) {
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
      <path d="M7 3C7 2.4477 7.4477 2 8 2L16 2C16.5523 2 17 2.4477 17 3L17 21C17 21.5523 16.5523 22 16 22L8 22C7.4477 22 7 21.5523 7 21L7 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 3L16 3L16 21L8 21L8 3ZM5 6L2 6L2 8.5M2 10.5L2 13.5M2 15.5L2 18L5 18M19 6L22 6L22 8.5M22 10.5L22 13.5M22 15.5L22 18L19 18"/>
    </svg>
  )
}
