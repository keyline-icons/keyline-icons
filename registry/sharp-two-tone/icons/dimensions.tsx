import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Dimensions({ size = 24, ...props }: IconProps) {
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
      <path d="M9 10C9 9.4477 9.4477 9 10 9L22 9C22.5523 9 23 9.4477 23 10L23 22C23 22.5523 22.5523 23 22 23L10 23C9.4477 23 9 22.5523 9 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 10L22 10L22 22L10 22L10 10ZM10 4L22 4M4 10L4 22M1 10L7 10M1 22L7 22M10 1L10 7M22 1L22 7"/>
    </svg>
  )
}
