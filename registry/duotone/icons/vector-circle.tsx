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
      <path d="M6.829 3.4408C8.3891 2.4982 10.1772 2 12 2C13.8228 2 15.6109 2.4982 17.171 3.4408M20.5592 6.829C21.5018 8.3891 22 10.1772 22 12C22 13.8228 21.5018 15.6109 20.5592 17.171M17.171 20.5592C15.6109 21.5018 13.8228 22 12 22C10.1772 22 8.3891 21.5018 6.829 20.5592M3.4408 17.171C2.4982 15.6109 2 13.8228 2 12C2 10.1772 2.4982 8.3891 3.4408 6.829" strokeOpacity="0.4"/>
      <path d="M5 2L6 2C7.1046 2 8 2.8954 8 4L8 6C8 7.1046 7.1046 8 6 8L4 8C2.8954 8 2 7.1046 2 6L2 4C2 2.8954 2.8954 2 4 2ZM19 2L20 2C21.1046 2 22 2.8954 22 4L22 6C22 7.1046 21.1046 8 20 8L18 8C16.8954 8 16 7.1046 16 6L16 4C16 2.8954 16.8954 2 18 2ZM19 16L20 16C21.1046 16 22 16.8954 22 18L22 20C22 21.1046 21.1046 22 20 22L18 22C16.8954 22 16 21.1046 16 20L16 18C16 16.8954 16.8954 16 18 16ZM5 16L6 16C7.1046 16 8 16.8954 8 18L8 20C8 21.1046 7.1046 22 6 22L4 22C2.8954 22 2 21.1046 2 20L2 18C2 16.8954 2.8954 16 4 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
