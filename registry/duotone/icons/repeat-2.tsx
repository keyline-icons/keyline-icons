import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Repeat2({ size = 24, ...props }: IconProps) {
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
      <path d="M3 6L6 3L9 6M6 3L6 15C6 16.6569 7.3431 18 9 18L11 18" strokeOpacity="0.4"/>
      <path d="M21 18L18 21L15 18M18 21L18 9C18 7.3431 16.6569 6 15 6L13 6"/>
    </svg>
  )
}
