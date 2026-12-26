import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Boxes({ size = 24, ...props }: IconProps) {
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
      <path d="M12 3L17 5.382L17 10.75L22 13.25L22 18.618L17 21L12 18.618L7 21L2 18.618L2 13.25L7 10.75L7 5.382L12 3ZM7 5.382L12 7.882L17 5.382M12 7.882L12 18.618M7 10.75L12 13.25L17 10.75M2 13.25L7 15.75L12 13.25L17 15.75L22 13.25M7 15.75L7 21M17 15.75L17 21"/>
    </svg>
  )
}
