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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8.1111 8.3889C8.1111 7.6218 8.7329 7 9.5 7C10.1304 7 10.6818 7.4247 10.8428 8.0342L12.6789 14.9861C13.0868 16.5303 15.2233 16.6719 15.8314 15.1951L15.8889 15.0556M11.7435 11.4444L8.1111 17"/>
    </svg>
  )
}
