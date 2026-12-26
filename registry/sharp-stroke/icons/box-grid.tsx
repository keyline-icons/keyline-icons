import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxGrid({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L22 6.8477L22 17.1523L12 22L2 17.1523L2 6.8477L12 2ZM2 6.8477L12 12L22 6.8477M12 12L12 22M2 12L12 17L22 12M7 4.4239L17 9.4239L17 19.5761M17 4.4239L7 9.4239L7 19.5761"/>
    </svg>
  )
}
