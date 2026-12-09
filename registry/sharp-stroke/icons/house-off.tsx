import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M1.6141 11.0785L2 10.7782L6.9366 6.9366M9.3286 5.0751L12 2.9963L22 10.7782L22.3859 11.0785M4 9.2218L4 21L20 21L20 20M20 15.3431L20 9.2218M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
