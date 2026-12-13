import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointMinus({ size = 24, ...props }: IconProps) {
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
      <path d="M8 7L14 7C14.5523 7 15 7.4477 15 8L15 14C15 14.5523 14.5523 15 14 15L8 15C7.4477 15 7 14.5523 7 14L7 8C7 7.4477 7.4477 7 8 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 8L14 8L14 14L8 14L8 8ZM2 20L2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5L22 4M15 19L23 19"/>
    </svg>
  )
}
