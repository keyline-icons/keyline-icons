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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20 12L20 18C20 19.6569 18.6569 21 17 21L5 21C3.3431 21 2 19.6569 2 18L2 6C2 4.3431 3.3431 3 5 3L9 3M7 3L7 21M15 12L15 21M2 12L20 12M2 7.5L7 7.5M2 16.5L7 16.5M15 16.5L20 16.5M16 4L22 4"/>
    </svg>
  )
}
