import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarDoorRear({ size = 24, ...props }: IconProps) {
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
      <path d="M22 12L22 5C22 3.3431 20.6569 2 19 2L14.4 2C13.5606 2 12.7141 2.3541 12.1339 3.0037L2.4055 10.1959C2.1505 10.3844 2 10.6828 2 11L2 14.5C2 15.3284 2.6716 16 3.5 16C5.9853 16 8 18.0147 8 20.5C8 21.3284 8.6716 22 9.5 22L19 22C20.6569 22 22 20.6569 22 19Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 11L3 14.5C3 14.7761 3.2239 15 3.5 15C6.5376 15 9 17.4624 9 20.5C9 20.7761 9.2239 21 9.5 21L19 21C20.1046 21 21 20.1046 21 19L21 5C21 3.8954 20.1046 3 19 3L14.4 3C13.8 3 13.2 3.27 12.82 3.74L3 11ZM3 11L21 11M11.5 15L14.5 15"/>
    </svg>
  )
}
