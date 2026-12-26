import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SewingMachine({ size = 24, ...props }: IconProps) {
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
      <path d="M13 17L13 10C13 9.1716 12.3284 8.5 11.5 8.5L8.5 8.5C7.9477 8.5 7.5 8.9477 7.5 9.5L7.5 10C7.5 10.5523 7.0523 11 6.5 11L4 11C3.4477 11 3 10.5523 3 10L3 5C3 3.8954 3.8954 3 5 3L15 3C16.6569 3 18 4.3431 18 6L18 17M3 17L21 17C21.5523 17 22 17.4477 22 18L22 20C22 20.5523 21.5523 21 21 21L3 21C2.4477 21 2 20.5523 2 20L2 18C2 17.4477 2.4477 17 3 17ZM5.25 11L5.25 13M18 6L22 6M22 3.5L22 8.5"/>
    </svg>
  )
}
