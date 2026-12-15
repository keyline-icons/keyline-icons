import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareLambda({ size = 24, ...props }: IconProps) {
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
      <path d="M3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 3L21 3L21 21L3 21L3 3ZM8.1111 9.3889L8.1111 8.3889C8.1111 7.6218 8.7329 7 9.5 7C10.1304 7 10.6818 7.4247 10.8428 8.0342L12.6789 14.9861C13.0868 16.5303 15.2233 16.6719 15.8314 15.1951L15.8889 15.0556L16.144 14.4367M11.7435 11.4444L8.1111 17L7.8151 17.4528"/>
    </svg>
  )
}
