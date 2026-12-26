import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxCutaway({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L22 6.8477L22 17.1523L12 22L2 17.1523L2 6.8477L12 2ZM12 7L17 9.5L17 14.5L12 17L7 14.5L7 9.5L12 7ZM12 7L12 12L7 14.5M12 12L17 14.5M7 9.5L2 6.8477M17 9.5L22 6.8477M12 17L12 22"/>
    </svg>
  )
}
