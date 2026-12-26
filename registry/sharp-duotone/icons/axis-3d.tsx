import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Axis3d({ size = 24, ...props }: IconProps) {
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
      <path d="M8 16L2 22M2 17L2 22L7 22" strokeOpacity="0.4"/>
      <path d="M8 2L8 16L22 16M4.7071 5.2929L8 2L11.2929 5.2929M18.7071 12.7071L22 16L18.7071 19.2929"/>
    </svg>
  )
}
