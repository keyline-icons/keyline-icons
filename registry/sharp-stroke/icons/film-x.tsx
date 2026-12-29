import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmX({ size = 24, ...props }: IconProps) {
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
      <path d="M2 13L20 13L20 22L2 22L2 4L10 4M7 4L7 22M15 13L15 22M2 8.5L7 8.5M2 17.5L7 17.5M15 17.5L20 17.5M15.7071 1.7071L22.2929 8.2929M22.2929 1.7071L15.7071 8.2929"/>
    </svg>
  )
}
