import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MonitorSmartphone({ size = 24, ...props }: IconProps) {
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
      <path d="M16 9L22 9C22.5523 9 23 9.4477 23 10L23 22C23 22.5523 22.5523 23 22 23L16 23C15.4477 23 15 22.5523 15 22L15 10C15 9.4477 15.4477 9 16 9Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 14L2 14L2 2L18 2L18 7M10 14L10 18M7 18L13 18M16 10L22 10L22 22L16 22Z"/>
    </svg>
  )
}
