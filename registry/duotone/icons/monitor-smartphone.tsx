import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MonitorSmartphone({ size = 24, ...props }: IconProps) {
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
      <path d="M12 14L5 14C3.3431 14 2 12.6569 2 11L2 5C2 3.3431 3.3431 2 5 2L15 2C16.6569 2 18 3.3431 18 5L18 6M10 14L10 18M8 18L12 18" strokeOpacity="0.4"/>
      <path d="M18 9L20 9C21.6569 9 23 10.3431 23 12L23 20C23 21.6569 21.6569 23 20 23L18 23C16.3431 23 15 21.6569 15 20L15 12C15 10.3431 16.3431 9 18 9Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
