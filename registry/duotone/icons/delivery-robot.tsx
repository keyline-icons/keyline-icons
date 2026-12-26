import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DeliveryRobot({ size = 24, ...props }: IconProps) {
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
      <path d="M3 13C3 10.7909 4.7909 9 7 9L17 9C19.2091 9 21 10.7909 21 13L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 18C5.1046 18 6 18.8954 6 20C6 21.1046 5.1046 22 4 22C2.8954 22 2 21.1046 2 20C2 18.8954 2.8954 18 4 18ZM12 18C13.1046 18 14 18.8954 14 20C14 21.1046 13.1046 22 12 22C10.8954 22 10 21.1046 10 20C10 18.8954 10.8954 18 12 18ZM20 18C21.1046 18 22 18.8954 22 20C22 21.1046 21.1046 22 20 22C18.8954 22 18 21.1046 18 20C18 18.8954 18.8954 18 20 18ZM7 10L7 5"/>
      <path d="M9.75 7L7 7C6.4477 7 6 6.5523 6 6L6 2.5C6 1.6716 6.6716 1 7.5 1L12.5 1C13.3284 1 14 1.6716 14 2.5L14 5.5C14 6.3284 13.3284 7 12.5 7ZM13 14C13 14.5523 12.5523 15 12 15C11.4477 15 11 14.5523 11 14C11 13.4477 11.4477 13 12 13C12.5523 13 13 13.4477 13 14ZM17 14C17 14.5523 16.5523 15 16 15C15.4477 15 15 14.5523 15 14C15 13.4477 15.4477 13 16 13C16.5523 13 17 13.4477 17 14Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
