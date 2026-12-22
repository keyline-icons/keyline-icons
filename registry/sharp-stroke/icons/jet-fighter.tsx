import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function JetFighter({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L14.6 7.4L14.6 9.4L22 14.4L22 16L14.6 16L14.6 18.6L18 20.6L18 22L6 22L6 20.6L9.4 18.6L9.4 16L2 16L2 14.4L9.4 9.4L9.4 7.4ZM22 10L22 19M2 10L2 19"/>
    </svg>
  )
}
