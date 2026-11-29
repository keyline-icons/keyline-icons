import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareEighthNote({ size = 24, ...props }: IconProps) {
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
      <path d="M3 3L21 3L21 21L3 21L3 3ZM12 15C12 16.1046 11.1046 17 10 17C8.8954 17 8 16.1046 8 15C8 13.8954 8.8954 13 10 13C11.1046 13 12 13.8954 12 15ZM12 15L12 8C12 7.4477 12.4477 7 13 7C13.2652 7 13.5196 7.1054 13.7071 7.2929L16 9.5858L16 13"/>
    </svg>
  )
}
