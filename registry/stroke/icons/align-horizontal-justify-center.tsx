import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyCenter({ size = 24, ...props }: IconProps) {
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
      <path d="M5 6H6C7.1046 6 8 6.8954 8 8V16C8 17.1046 7.1046 18 6 18H5C3.8954 18 3 17.1046 3 16V8C3 6.8954 3.8954 6 5 6ZM12 2V22M18 6H19C20.1046 6 21 6.8954 21 8V16C21 17.1046 20.1046 18 19 18H18C16.8954 18 16 17.1046 16 16V8C16 6.8954 16.8954 6 18 6Z"/>
    </svg>
  )
}
