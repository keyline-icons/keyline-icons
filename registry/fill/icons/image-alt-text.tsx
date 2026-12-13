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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 14C22 16.2091 20.2091 18 18 18L6 18C3.7909 18 2 16.2091 2 14L2 6ZM16 6.5C15.1716 6.5 14.5 7.1716 14.5 8C14.5 8.8284 15.1716 9.5 16 9.5C16.8284 9.5 17.5 8.8284 17.5 8C17.5 7.1716 16.8284 6.5 16 6.5ZM4 14C4 15.1046 4.8954 16 6 16L16 16L10.0607 10.0607C9.4749 9.4749 8.5251 9.4749 7.9393 10.0607L4 14Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M3 21L13 21M17 21L21 21"/>
    </svg>
  )
}
