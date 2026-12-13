import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Reframe({ size = 24, ...props }: IconProps) {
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
      <path d="M8 5C8 3.8954 8.8954 3 10 3L14 3C15.1046 3 16 3.8954 16 5L16 19C16 20.1046 15.1046 21 14 21L10 21C8.8954 21 8 20.1046 8 19L8 5ZM4 6L3 6C2.4477 6 2 6.4477 2 7L2 7.5M2 11.5L2 12.5M2 16.5L2 17C2 17.5523 2.4477 18 3 18L4 18M20 6L21 6C21.5523 6 22 6.4477 22 7L22 7.5M22 11.5L22 12.5M22 16.5L22 17C22 17.5523 21.5523 18 21 18L20 18"/>
    </svg>
  )
}
