import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Dishwasher({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20 6L4 6C3.4477 6 3 5.5523 3 5L3 2C3 1.4477 3.4477 1 4 1L20 1C20.5523 1 21 1.4477 21 2L21 5C21 5.5523 20.5523 6 20 6Z" fill="currentColor"/>
      <path d="M21 9L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 9C3 8.4477 3.4477 8 4 8L20 8C20.5523 8 21 8.4477 21 9ZM14.8284 18.3284C15.5512 17.6057 16 16.6043 16 15.5C16 14.6346 15.7193 13.7924 15.2 13.1L12.8 9.9C12.6111 9.6482 12.3148 9.5 12 9.5C11.6852 9.5 11.3889 9.6482 11.2 9.9L8.8 13.1C8.2807 13.7924 8 14.6346 8 15.5C8 17.7092 9.7908 19.5 12 19.5C13.1043 19.5 14.1057 19.0512 14.8284 18.3284Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
