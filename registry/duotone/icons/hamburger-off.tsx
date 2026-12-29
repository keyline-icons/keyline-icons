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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M10 10L3.0549 10C3.2582 8.1614 4.0152 6.4898 5.1556 5.1556ZM16 16L3 16C1.8954 16 1 15.1046 1 14C1 12.8954 1.8954 12 3 12L12 12ZM20.2842 20.2842C19.5615 21.3213 18.36 22 17 22L7 22C4.7908 22 3 20.2092 3 18L18 18ZM12 2C16.6326 2 20.4476 5.5 20.9451 10L14.2426 10L8.4642 4.2216C8.2241 3.9815 8.1223 3.636 8.1937 3.3041C8.2651 2.9722 8.5001 2.6992 8.8176 2.5788C9.807 2.2047 10.8796 2 12 2ZM16.2426 12L21 12C22.1046 12 23 12.8954 23 14C23 15.1046 22.1046 16 21 16L20.2426 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
