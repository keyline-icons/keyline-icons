import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HamburgerOff({ size = 24, ...props }: IconProps) {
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
      <path d="M4 12L4 11C4 9.0454 4.7009 7.2546 5.8651 5.8651M8.0669 4.032C9.2283 3.375 10.5704 3 12 3C16.4183 3 20 6.5817 20 11L20 12M16 16L2 16L2 12L12 12M16.6569 12L22 12L22 17M4 16L4 21L20 21L20 20M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
