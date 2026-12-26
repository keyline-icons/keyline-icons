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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22 12L22 3C22 2.4477 21.5523 2 21 2L13.8209 2C13.6069 2 13.3985 2.0687 13.2264 2.1959L2.4055 10.1959C2.1505 10.3845 2 10.6828 2 11L2 15C2 15.5523 2.4477 16 3 16C5.7614 16 8 18.2386 8 21C8 21.5523 8.4477 22 9 22L21 22C21.5523 22 22 21.5523 22 21Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6.0347 10L14.1504 4L20 4L20 10Z" fill="currentColor" stroke="none"/>
      <path d="M10.5 15L15.5 15"/>
    </svg>
  )
}
