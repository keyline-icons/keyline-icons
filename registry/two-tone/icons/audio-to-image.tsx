import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AudioToImage({ size = 24, ...props }: IconProps) {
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
      <path d="M13 5C13 4.4477 13.4477 4 14 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 11C4 10.4477 4.4477 10 5 10L12 10C12.5523 10 13 9.5523 13 9L13 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 11M5.8787 21.1213L11.9393 15.0607C12.5251 14.4749 13.4749 14.4749 14.0607 15.0607L20.5 21.5M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5"/>
      <path d="M17 8.5C17.8284 8.5 18.5 9.1716 18.5 10C18.5 10.8284 17.8284 11.5 17 11.5C16.1716 11.5 15.5 10.8284 15.5 10C15.5 9.1716 16.1716 8.5 17 8.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
