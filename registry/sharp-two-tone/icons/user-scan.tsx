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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2L11 2C8.7909 2 7 3.7909 7 6C7 8.2091 8.7909 10 11 10L12 10L12 2ZM12 12L10 12C6.134 12 3 15.134 3 19L3 21C3 21.5523 3.4477 22 4 22L12 22L12 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 1L12 23M16 2L16 11M16 13L16 22M20 3L20 7M20 9L20 15M20 17L20 21M12 13L10 13C6.6863 13 4 15.6863 4 19L4 21L12 21M12 3L11 3C9.3431 3 8 4.3431 8 6C8 7.6569 9.3431 9 11 9L12 9"/>
    </svg>
  )
}
