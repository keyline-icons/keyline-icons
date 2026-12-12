import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserScan({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L11 2C8.7909 2 7 3.7909 7 6C7 8.2091 8.7909 10 11 10L12 10L12 2ZM12 12L10 12C6.134 12 3 15.134 3 19L3 20C3 21.1046 3.8954 22 5 22L12 22L12 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 2L12 22M16 3L16 10M16 14L16 21M20 4L20 6M20 10L20 14M20 18L20 20M12 13L10 13C6.6863 13 4 15.6863 4 19L4 20C4 20.5523 4.4477 21 5 21L12 21M11 3C9.3431 3 8 4.3431 8 6C8 7.6569 9.3431 9 11 9"/>
    </svg>
  )
}
