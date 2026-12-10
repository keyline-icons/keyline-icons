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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M21 17C21 19.2091 19.2091 21 17 21L7.23438 21L21 7.23438L21 17ZM3 16.75L3 7C3 4.7909 4.7909 3 7 3L16.75 3L3 16.75Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 21L21 3" fill="none"/>
    </svg>
  )
}
