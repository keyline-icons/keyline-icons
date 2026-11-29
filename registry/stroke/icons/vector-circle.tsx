import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M3 4C3 3.4477 3.4477 3 4 3L6 3C6.5523 3 7 3.4477 7 4L7 6C7 6.5523 6.5523 7 6 7L4 7C3.4477 7 3 6.5523 3 6ZM17 4C17 3.4477 17.4477 3 18 3L20 3C20.5523 3 21 3.4477 21 4L21 6C21 6.5523 20.5523 7 20 7L18 7C17.4477 7 17 6.5523 17 6ZM17 18C17 17.4477 17.4477 17 18 17L20 17C20.5523 17 21 17.4477 21 18L21 20C21 20.5523 20.5523 21 20 21L18 21C17.4477 21 17 20.5523 17 20ZM3 18C3 17.4477 3.4477 17 4 17L6 17C6.5523 17 7 17.4477 7 18L7 20C7 20.5523 6.5523 21 6 21L4 21C3.4477 21 3 20.5523 3 20ZM6.829 3.4408C8.3891 2.4982 10.1772 2 12 2C13.8228 2 15.6109 2.4982 17.171 3.4408M20.5592 6.829C21.5018 8.3891 22 10.1772 22 12C22 13.8228 21.5018 15.6109 20.5592 17.171M17.171 20.5592C15.6109 21.5018 13.8228 22 12 22C10.1772 22 8.3891 21.5018 6.829 20.5592M3.4408 17.171C2.4982 15.6109 2 13.8228 2 12C2 10.1772 2.4982 8.3891 3.4408 6.829"/>
    </svg>
  )
}
