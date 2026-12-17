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
      <path d="M7 1L17 1C19.2091 1 21 2.7909 21 5L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 5C3 2.7909 4.7909 1 7 1Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M19 5L19 7L5 7L5 5ZM14.8284 17.8284C14.1057 18.5512 13.1043 19 12 19C9.7908 19 8 17.2092 8 15C8 14.1346 8.2807 13.2924 8.8 12.6L10.6 10.2C11.3 9.2667 12.7 9.2667 13.4 10.2L15.2 12.6C15.7193 13.2924 16 14.1346 16 15C16 16.1043 15.5512 17.1057 14.8284 17.8284Z" fill="currentColor"/>
    </svg>
  )
}
