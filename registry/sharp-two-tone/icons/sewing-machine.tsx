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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 16L12 9.5L8.5 9.5L8.5 11C8.5 11.5523 8.0523 12 7.5 12L3 12C2.4477 12 2 11.5523 2 11L2 3C2 2.4477 2.4477 2 3 2L18 2C18.5523 2 19 2.4477 19 3L19 16L22 16C22.5523 16 23 16.4477 23 17L23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21L1 17C1 16.4477 1.4477 16 2 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 17L13 8.5L7.5 8.5L7.5 11L3 11L3 3L18 3L18 17M2 17L22 17L22 21L2 21ZM5.25 11L5.25 14M18 6L22 6M22 2.5L22 9.5"/>
    </svg>
  )
}
