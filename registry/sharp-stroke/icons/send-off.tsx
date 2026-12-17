import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SendOff({ size = 24, ...props }: IconProps) {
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
      <path d="M17.4336 17.4336L16.0826 22L10.369 13.631L2 7.9174L6.5664 6.5664M9.9093 5.5773L22 2L18.4227 14.0907M10.369 13.631L12 12M13.8284 10.1716L22 2M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
