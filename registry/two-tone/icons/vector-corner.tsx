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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M10 4L14 4C15.1046 4 16 4.8954 16 6L16 10C16 11.1046 15.1046 12 14 12L10 12C8.8954 12 8 11.1046 8 10L8 6C8 4.8954 8.8954 4 10 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 5L14 5C14.5523 5 15 5.4477 15 6L15 10C15 10.5523 14.5523 11 14 11L10 11C9.4477 11 9 10.5523 9 10L9 6C9 5.4477 9.4477 5 10 5ZM9 10L2 19M15 10L22 19"/>
    </svg>
  )
}
