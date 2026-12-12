import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DirectorChair({ size = 24, ...props }: IconProps) {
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
      <path d="M4 8L4 3C4 2.4477 4.4477 2 5 2L19 2C19.5523 2 20 2.4477 20 3L20 8L4 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 8L6 8L6 13L4 13L4 8ZM18 8L20 8L20 13L18 13L18 8Z" fill="currentColor" stroke="none"/>
      <path d="M2 13L22 13M6 13L18.252 21.168M18 13L5.748 21.168"/>
    </svg>
  )
}
