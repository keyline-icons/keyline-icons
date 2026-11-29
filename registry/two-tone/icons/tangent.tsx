import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Tangent({ size = 24, ...props }: IconProps) {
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
      <path d="M9 4L10 4C11.1046 4 12 4.8954 12 6L12 8C12 9.1046 11.1046 10 10 10L8 10C6.8954 10 6 9.1046 6 8L6 6C6 4.8954 6.8954 4 8 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 6C7 5.4477 7.4477 5 8 5L10 5C10.5523 5 11 5.4477 11 6L11 8C11 8.5523 10.5523 9 10 9L8 9C7.4477 9 7 8.5523 7 8ZM7 7L2.5 7M11 7L21.5 7M8.5995 9C7.8924 9.7071 5.5 11.5 3 19M9.2396 9C11.0284 9.8944 16 12.75 19 19"/>
      <path d="M4 7C4 7.8284 3.3284 8.5 2.5 8.5C1.6716 8.5 1 7.8284 1 7C1 6.1716 1.6716 5.5 2.5 5.5C3.3284 5.5 4 6.1716 4 7ZM23 7C23 7.8284 22.3284 8.5 21.5 8.5C20.6716 8.5 20 7.8284 20 7C20 6.1716 20.6716 5.5 21.5 5.5C22.3284 5.5 23 6.1716 23 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
