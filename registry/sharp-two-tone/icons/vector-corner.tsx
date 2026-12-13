import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCorner({ size = 24, ...props }: IconProps) {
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
      <path d="M9 4L15 4C15.5523 4 16 4.4477 16 5L16 11C16 11.5523 15.5523 12 15 12L9 12C8.4477 12 8 11.5523 8 11L8 5C8 4.4477 8.4477 4 9 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 5L15 5L15 11L9 11L9 5ZM9 10L1.7933 19.3912M15 10L22.2067 19.3912"/>
    </svg>
  )
}
