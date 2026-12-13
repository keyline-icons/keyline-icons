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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9.75 1L14.25 1C14.8023 1 15.25 1.4477 15.25 2L15.25 6.5C15.25 7.0523 14.8023 7.5 14.25 7.5L9.75 7.5C9.1977 7.5 8.75 7.0523 8.75 6.5L8.75 2C8.75 1.4477 9.1977 1 9.75 1ZM17.5 7.5L22 7.5C22.5523 7.5 23 7.9477 23 8.5L23 13C23 13.5523 22.5523 14 22 14L17.5 14C16.9477 14 16.5 13.5523 16.5 13L16.5 8.5C16.5 7.9477 16.9477 7.5 17.5 7.5ZM14.75 16.5L19.25 16.5C19.8023 16.5 20.25 16.9477 20.25 17.5L20.25 22C20.25 22.5523 19.8023 23 19.25 23L14.75 23C14.1977 23 13.75 22.5523 13.75 22L13.75 17.5C13.75 16.9477 14.1977 16.5 14.75 16.5ZM4.75 16.5L9.25 16.5C9.8023 16.5 10.25 16.9477 10.25 17.5L10.25 22C10.25 22.5523 9.8023 23 9.25 23L4.75 23C4.1977 23 3.75 22.5523 3.75 22L3.75 17.5C3.75 16.9477 4.1977 16.5 4.75 16.5ZM2 7.5L6.5 7.5C7.0523 7.5 7.5 7.9477 7.5 8.5L7.5 13C7.5 13.5523 7.0523 14 6.5 14L2 14C1.4477 14 1 13.5523 1 13L1 8.5C1 7.9477 1.4477 7.5 2 7.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.75 2L14.25 2L14.25 6.5L9.75 6.5L9.75 2ZM17.5 8.5L22 8.5L22 13L17.5 13L17.5 8.5ZM14.75 17.5L19.25 17.5L19.25 22L14.75 22L14.75 17.5ZM4.75 17.5L9.25 17.5L9.25 22L4.75 22L4.75 17.5ZM2 8.5L6.5 8.5L6.5 13L2 13L2 8.5ZM14.25 6.1371L17.5 8.8629M19.0625 13L17.6875 17.5M14.75 19.75L9.25 19.75M6.3125 17.5L4.9375 13M6.5 8.8629L9.75 6.1371"/>
    </svg>
  )
}
