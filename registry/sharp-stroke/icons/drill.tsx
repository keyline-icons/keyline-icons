import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Drill({ size = 24, ...props }: IconProps) {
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
      <path d="M6 2L15 2L15 10L6 10C3.7909 10 2 8.2091 2 6C2 3.7909 3.7909 2 6 2ZM15 3.5L19 3.5L19 8.5L15 8.5M19 6L23 6M7 10L5 19L10 19L11 10M10.5556 14L14 14M7.5 19C7.5 21 6 22 4 22L1 22" fill="none"/>
    </svg>
  )
}
