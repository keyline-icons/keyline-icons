import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TriangleZap({ size = 24, ...props }: IconProps) {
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
      <path d="M11.1259 2.5144C11.5069 1.8285 12.4931 1.8285 12.8741 2.5144L22.8727 20.5144C23.243 21.1809 22.761 22 21.9986 22L2.0014 22C1.239 22 0.757 21.1809 1.1273 20.5144Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 3L2 21L22 21L12 3ZM12.35 9.95L9.95 13.95L14.05 13.95L11.65 17.95"/>
    </svg>
  )
}
