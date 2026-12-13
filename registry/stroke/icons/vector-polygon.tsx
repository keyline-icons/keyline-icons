import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPolygon({ size = 24, ...props }: IconProps) {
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
      <path d="M10.75 2L13.25 2C13.8023 2 14.25 2.4477 14.25 3L14.25 5.5C14.25 6.0523 13.8023 6.5 13.25 6.5L10.75 6.5C10.1977 6.5 9.75 6.0523 9.75 5.5L9.75 3C9.75 2.4477 10.1977 2 10.75 2ZM18.5 8.5L21 8.5C21.5523 8.5 22 8.9477 22 9.5L22 12C22 12.5523 21.5523 13 21 13L18.5 13C17.9477 13 17.5 12.5523 17.5 12L17.5 9.5C17.5 8.9477 17.9477 8.5 18.5 8.5ZM15.75 17.5L18.25 17.5C18.8023 17.5 19.25 17.9477 19.25 18.5L19.25 21C19.25 21.5523 18.8023 22 18.25 22L15.75 22C15.1977 22 14.75 21.5523 14.75 21L14.75 18.5C14.75 17.9477 15.1977 17.5 15.75 17.5ZM5.75 17.5L8.25 17.5C8.8023 17.5 9.25 17.9477 9.25 18.5L9.25 21C9.25 21.5523 8.8023 22 8.25 22L5.75 22C5.1977 22 4.75 21.5523 4.75 21L4.75 18.5C4.75 17.9477 5.1977 17.5 5.75 17.5ZM3 8.5L5.5 8.5C6.0523 8.5 6.5 8.9477 6.5 9.5L6.5 12C6.5 12.5523 6.0523 13 5.5 13L3 13C2.4477 13 2 12.5523 2 12L2 9.5C2 8.9477 2.4477 8.5 3 8.5ZM14.25 6.1371L17.5 8.8629M19.0625 13L17.6875 17.5M14.75 19.75L9.25 19.75M6.3125 17.5L4.9375 13M6.5 8.8629L9.75 6.1371"/>
    </svg>
  )
}
