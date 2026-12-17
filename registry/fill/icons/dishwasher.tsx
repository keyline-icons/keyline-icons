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
      <path d="M7 1L17 1C19.2091 1 21 2.7909 21 5L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 5C3 2.7909 4.7909 1 7 1ZM5 5L5 7L19 7L19 5ZM14.8284 17.8284C15.5512 17.1057 16 16.1043 16 15C16 14.1346 15.7193 13.2924 15.2 12.6L13.4 10.2C12.7 9.2667 11.3 9.2667 10.6 10.2L8.8 12.6C8.2807 13.2924 8 14.1346 8 15C8 17.2092 9.7908 19 12 19C13.1043 19 14.1057 18.5512 14.8284 17.8284Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
