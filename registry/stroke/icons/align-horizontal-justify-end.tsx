import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyEnd({ size = 24, ...props }: IconProps) {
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
      <path d="M5 8H6C7.1046 8 8 8.8954 8 10V14C8 15.1046 7.1046 16 6 16H5C3.8954 16 3 15.1046 3 14V10C3 8.8954 3.8954 8 5 8ZM14 4H15C16.1046 4 17 4.8954 17 6V18C17 19.1046 16.1046 20 15 20H14C12.8954 20 12 19.1046 12 18V6C12 4.8954 12.8954 4 14 4ZM21 2V22"/>
    </svg>
  )
}
