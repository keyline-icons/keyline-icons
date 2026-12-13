import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClockFast({ size = 24, ...props }: IconProps) {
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
      <path d="M6 4C10.1255 0.9058 15.9275 1.4563 19.3975 5.2712C22.8675 9.086 22.8675 14.914 19.3975 18.7288C15.9275 22.5437 10.1255 23.0942 6 20M3 8L6 8M2 12L7 12M3 16L6 16M12 6L12 12L17 12"/>
    </svg>
  )
}
