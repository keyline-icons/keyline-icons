import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandbagOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 7C3 6.4477 3.4477 6 4 6L6 6ZM8.6543 3.2843C9.5725 2.4576 10.7644 2 12 2C14.376 2 16.4238 3.672 16.899 6L20 6C20.5523 6 21 6.4477 21 7L21 17.3431L9.6569 6L14.8284 6C14.4047 4.8016 13.2713 4 12 4C11.2586 4 10.5435 4.2746 9.9926 4.7706Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 20L20 21L4 21L4 7L7 7M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
