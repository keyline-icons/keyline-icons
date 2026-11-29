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
      <path d="M3 2V22M9 4H10C11.1046 4 12 4.8954 12 6V18C12 19.1046 11.1046 20 10 20H9C7.8954 20 7 19.1046 7 18V6C7 4.8954 7.8954 4 9 4ZM18 8H19C20.1046 8 21 8.8954 21 10V14C21 15.1046 20.1046 16 19 16H18C16.8954 16 16 15.1046 16 14V10C16 8.8954 16.8954 8 18 8Z"/>
    </svg>
  )
}
