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
      <path d="M9.75 2L14.25 2L14.25 6.5L9.75 6.5L9.75 2ZM17.5 8.5L22 8.5L22 13L17.5 13L17.5 8.5ZM14.75 17.5L19.25 17.5L19.25 22L14.75 22L14.75 17.5ZM4.75 17.5L9.25 17.5L9.25 22L4.75 22L4.75 17.5ZM2 8.5L6.5 8.5L6.5 13L2 13L2 8.5ZM14.25 6.1371L17.5 8.8629M19.0625 13L17.6875 17.5M14.75 19.75L9.25 19.75M6.3125 17.5L4.9375 13M6.5 8.8629L9.75 6.1371"/>
    </svg>
  )
}
