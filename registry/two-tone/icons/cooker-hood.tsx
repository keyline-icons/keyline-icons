import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CookerHood({ size = 24, ...props }: IconProps) {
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
      <path d="M3.5193 14L7 9.6492L7 5C7 3.8954 7.8954 3 9 3L15 3C16.1046 3 17 3.8954 17 5L17.0001 9.6493L20.4807 14L20.5 14C21.8807 14 23 15.1193 23 16.5L23 18.5C23 19.8807 21.8807 21 20.5 21L3.5 21C2.1193 21 1 19.8807 1 18.5L1 16.5C1 15.1193 2.1193 14 3.5 14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 15L7.7809 10.2739C7.9227 10.0966 8 9.8763 8 9.6492L8 5C8 4.4477 8.4477 4 9 4L15 4C15.5523 4 16 4.4477 16 5L16 9.6492C16 9.8763 16.0773 10.0966 16.2191 10.2739L20 15M3.5 15L20.5 15C21.3284 15 22 15.6716 22 16.5L22 18.5C22 19.3284 21.3284 20 20.5 20L3.5 20C2.6716 20 2 19.3284 2 18.5L2 16.5C2 15.6716 2.6716 15 3.5 15Z"/>
    </svg>
  )
}
