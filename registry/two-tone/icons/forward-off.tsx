import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ForwardOff({ size = 24, ...props }: IconProps) {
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
      <path d="M10 10L6 10C3.7909 10 2 11.7909 2 14L2 20" strokeOpacity="0.4"/>
      <path d="M2 2L22 22"/>
      <path d="M16 4L22 10L18.8284 13.1716M22 10L15.6569 10" strokeOpacity="0.4"/>
    </svg>
  )
}
