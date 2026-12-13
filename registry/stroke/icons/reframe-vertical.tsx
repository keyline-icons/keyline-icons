import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ReframeVertical({ size = 24, ...props }: IconProps) {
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
      <path d="M5 8C3.8954 8 3 8.8954 3 10L3 14C3 15.1046 3.8954 16 5 16L19 16C20.1046 16 21 15.1046 21 14L21 10C21 8.8954 20.1046 8 19 8L5 8ZM6 4L6 3C6 2.4477 6.4477 2 7 2L7.5 2M11.5 2L12.5 2M16.5 2L17 2C17.5523 2 18 2.4477 18 3L18 4M6 20L6 21C6 21.5523 6.4477 22 7 22L7.5 22M11.5 22L12.5 22M16.5 22L17 22C17.5523 22 18 21.5523 18 21L18 20"/>
    </svg>
  )
}
