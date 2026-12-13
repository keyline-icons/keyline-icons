import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageAltText({ size = 24, ...props }: IconProps) {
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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 14C22 16.2091 20.2091 18 18 18L6 18C3.7909 18 2 16.2091 2 14L2 6Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 14C21 15.6569 19.6569 17 18 17L6 17C4.3431 17 3 15.6569 3 14L3 6ZM3.2 14.8L7.9393 10.0607C8.5251 9.4749 9.4749 9.4749 10.0607 10.0607L17 17M3 21L13 21M17 21L21 21"/>
      <path d="M16 6.5C16.8284 6.5 17.5 7.1716 17.5 8C17.5 8.8284 16.8284 9.5 16 9.5C15.1716 9.5 14.5 8.8284 14.5 8C14.5 7.1716 15.1716 6.5 16 6.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
