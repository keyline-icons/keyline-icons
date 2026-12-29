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
      <path d="M8 11.0001L20 11C20.5523 11 21 11.4477 21 12L21 21C21 21.5523 20.5523 22 20 22L2 22C1.4477 22 1 21.5523 1 21L1 3C1 2.4477 1.4477 2 2 2L10 2L10 4.0001L8 4.0001Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 13L14 13L14 20L8 20ZM3 6.5L6 6.5L6 8.5L3 8.5ZM3 11L6 11L6 13L3 13ZM3 15.5L6 15.5L6 17.5L3 17.5ZM16 15.5L19 15.5L19 17.5L16 17.5Z" fill="currentColor" stroke="none"/>
      <path d="M15 4L23 4"/>
    </svg>
  )
}
