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
      <path d="M20.2842 20.2842C19.5615 21.3213 18.36 22 17 22L7 22C4.7908 22 3 20.2092 3 18L3 16.829C1.8013 16.405 1 15.2715 1 14C1 12.7279 1.8021 11.594 3.0016 11.1704C3.0005 11.1136 3 11.0568 3 11C3 8.7692 3.8116 6.728 5.1556 5.1556ZM12 2C16.9706 2 21 6.0294 21 11C21 11.0568 20.9995 11.1136 20.9984 11.1704C22.1979 11.594 23 12.7279 23 14C23 14.9401 22.5619 15.8048 21.8491 16.3631C21.4507 16.6744 20.8827 16.64 20.5252 16.2825L8.4642 4.2216C8.2241 3.9815 8.1223 3.636 8.1937 3.3041C8.2651 2.9722 8.5001 2.6992 8.8176 2.5788C9.807 2.2047 10.8796 2 12 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 11C4 9.0454 4.7009 7.2546 5.8651 5.8651M16 16L4 16C2.8954 16 2 15.1046 2 14C2 12.8954 2.8954 12 4 12L12 12M4 16L4 18C4 19.6569 5.3431 21 7 21L17 21C18.0847 21 19.035 20.4244 19.5619 19.5619M2 2L22 22"/>
    </svg>
  )
}
