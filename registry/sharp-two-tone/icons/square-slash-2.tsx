import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareSlash2({ size = 24, ...props }: IconProps) {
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
      <path d="M21 20C21 20.5523 20.5523 21 20 21L7.22656 21L21 7.22656L21 20ZM3 16.7422L3 4C3 3.4477 3.4477 3 4 3L16.7422 3L3 16.7422Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 4L20 4L20 20L4 20ZM2.7071 21.2929L21.2929 2.7071" fill="none"/>
    </svg>
  )
}
