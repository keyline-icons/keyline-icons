import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BarrierGate({ size = 24, ...props }: IconProps) {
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
      <path d="M8 14L8 21C8 21.5523 7.5523 22 7 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 3.3431 3.3431 2 5 2C6.6569 2 8 3.3431 8 5L8 7L20.5 7C21.8807 7 23 8.1193 23 9.5L23 11.5C23 12.8807 21.8807 14 20.5 14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 3C6.1046 3 7 3.8954 7 5L7 21L3 21L3 5C3 3.8954 3.8954 3 5 3ZM2 21L8 21M7 8L20.5 8C21.3284 8 22 8.6716 22 9.5L22 11.5C22 12.3284 21.3284 13 20.5 13L7 13M10.65 13L13.15 8M15.65 13L18.15 8"/>
    </svg>
  )
}
