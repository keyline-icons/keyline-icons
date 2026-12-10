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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22 3.41406L3.41406 22L2 20.5859L20.5859 2L22 3.41406ZM21 20C21 20.5523 20.5523 21 20 21L7.22656 21L21 7.22656L21 20ZM3 16.7422L3 4C3 3.4477 3.4477 3 4 3L16.7422 3L3 16.7422Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
