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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 17C22 17.5523 21.5523 18 21 18L3 18C2.4477 18 2 17.5523 2 17L2 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 3L21 3L21 17L3 17L3 3ZM3 15L9 9L17 17M2 21L14 21M16 21L22 21"/>
      <path d="M16 6.5C16.8284 6.5 17.5 7.1716 17.5 8C17.5 8.8284 16.8284 9.5 16 9.5C15.1716 9.5 14.5 8.8284 14.5 8C14.5 7.1716 15.1716 6.5 16 6.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
