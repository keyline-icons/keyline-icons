import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyStart({ size = 24, ...props }: IconProps) {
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
      <path d="M4 2L4 22C4 22.5523 3.5523 23 3 23C2.4477 23 2 22.5523 2 22L2 2C2 1.4477 2.4477 1 3 1C3.5523 1 4 1.4477 4 2ZM13 12L13 18C13 19.6569 11.6569 21 10 21L9 21C7.3431 21 6 19.6569 6 18L6 6C6 4.3431 7.3431 3 9 3L10 3C11.6569 3 13 4.3431 13 6ZM22 12L22 14C22 15.6569 20.6569 17 19 17L18 17C16.3431 17 15 15.6569 15 14L15 10C15 8.3431 16.3431 7 18 7L19 7C20.6569 7 22 8.3431 22 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 2V22M9 4H10C11.1046 4 12 4.8954 12 6V18C12 19.1046 11.1046 20 10 20H9C7.8954 20 7 19.1046 7 18V6C7 4.8954 7.8954 4 9 4ZM18 8H19C20.1046 8 21 8.8954 21 10V14C21 15.1046 20.1046 16 19 16H18C16.8954 16 16 15.1046 16 14V10C16 8.8954 16.8954 8 18 8Z"/>
    </svg>
  )
}
