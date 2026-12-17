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
      <path d="M4 1L20 1C20.5523 1 21 1.4477 21 2L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M19 5L19 7L5 7L5 5ZM14.8284 17.8284C14.1057 18.5512 13.1043 19 12 19C9.7908 19 8 17.2092 8 15C8 14.1346 8.2807 13.2924 8.8 12.6L11.2 9.4C11.3889 9.1482 11.6852 9 12 9C12.3148 9 12.6111 9.1482 12.8 9.4L15.2 12.6C15.7193 13.2924 16 14.1346 16 15C16 16.1043 15.5512 17.1057 14.8284 17.8284Z" fill="currentColor"/>
    </svg>
  )
}
