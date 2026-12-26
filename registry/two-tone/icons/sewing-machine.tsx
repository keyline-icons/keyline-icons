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
      <path d="M12 16L12 10C12 9.7239 11.7761 9.5 11.5 9.5L8.5 9.5L8.5 10C8.5 11.1046 7.6046 12 6.5 12L4 12C2.8954 12 2 11.1046 2 10L2 5C2 3.3431 3.3431 2 5 2L15 2C17.2092 2 19 3.7908 19 6L19 16L21 16C22.1046 16 23 16.8954 23 18L23 20C23 21.1046 22.1046 22 21 22L3 22C1.8954 22 1 21.1046 1 20L1 18C1 16.8954 1.8954 16 3 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 17L13 10C13 9.1716 12.3284 8.5 11.5 8.5L8.5 8.5C7.9477 8.5 7.5 8.9477 7.5 9.5L7.5 10C7.5 10.5523 7.0523 11 6.5 11L4 11C3.4477 11 3 10.5523 3 10L3 5C3 3.8954 3.8954 3 5 3L15 3C16.6569 3 18 4.3431 18 6L18 17M3 17L21 17C21.5523 17 22 17.4477 22 18L22 20C22 20.5523 21.5523 21 21 21L3 21C2.4477 21 2 20.5523 2 20L2 18C2 17.4477 2.4477 17 3 17ZM5.25 11L5.25 13M18 6L22 6M22 3.5L22 8.5"/>
    </svg>
  )
}
