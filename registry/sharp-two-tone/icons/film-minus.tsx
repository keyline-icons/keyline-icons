import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmMinus({ size = 24, ...props }: IconProps) {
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
      <path d="M21 12L21 21C21 21.5523 20.5523 22 20 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2L10 2L10 11L20 11C20.5523 11 21 11.4477 21 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12L20 12L20 21L2 21L2 3L10 3M7 3L7 21M15 12L15 21M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M15 4L23 4"/>
    </svg>
  )
}
