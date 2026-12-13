import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineWeight({ size = 24, ...props }: IconProps) {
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
      <path d="M2 4L22 4" strokeOpacity="0.4"/>
      <path d="M2 8L22 8L22 12L2 12L2 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 15L22 15L22 21L2 21L2 15Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
