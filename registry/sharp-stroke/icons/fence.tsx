import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Fence({ size = 24, ...props }: IconProps) {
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
      <path d="M5 20L5 7.1392L7.5 4L10 7.1392L10 20ZM14 20L14 7.1392L16.5 4L19 7.1392L19 20ZM1 9L5 9M10 9L14 9M19 9L23 9M1 15L5 15M10 15L14 15M19 15L23 15" fill="none"/>
    </svg>
  )
}
