import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GridWarp({ size = 24, ...props }: IconProps) {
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
      <path d="M3 3L21 3L21 21L3 21L3 3ZM9 3C6.6667 8.5 6.6667 15.5 9 21M15 3C17.3333 8.5 17.3333 15.5 15 21M3 9C8.5 6.6667 15.5 6.6667 21 9M3 15C8.5 17.3333 15.5 17.3333 21 15"/>
    </svg>
  )
}
