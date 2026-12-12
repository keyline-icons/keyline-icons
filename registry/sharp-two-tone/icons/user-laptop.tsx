import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserLaptop({ size = 24, ...props }: IconProps) {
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
      <path d="M11.5637 16.6489L13.0637 12.6489C13.21 12.2586 13.5832 12 14 12L22 12C22.5523 12 23 12.4477 23 13C23 13.1199 22.9784 13.2388 22.9363 13.3511L19.9363 21.3511C19.79 21.7414 19.4168 22 19 22L11 22C10.4477 22 10 21.5523 10 21C10 20.8801 10.0216 20.7612 10.0637 20.6489L11.5637 16.6489Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 3C10.6569 3 12 4.3431 12 6C12 7.6569 10.6569 9 9 9C7.3431 9 6 7.6569 6 6C6 4.3431 7.3431 3 9 3ZM5 21L2 21L2 19C2 15.6863 4.6863 13 8 13L10 13M7 21L11 21M11 21L14 13L22 13L19 21L11 21Z"/>
    </svg>
  )
}
