import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ChildSeat({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1L20.6 1C21.1523 1 21.6 1.4477 21.6 2L21.6 8.4C21.6 8.972 21.457 9.4806 21.2739 9.9227C21.0952 10.3543 20.8616 10.7589 20.6675 11.0974C20.4616 11.4566 20.2952 11.7498 20.1739 12.0425C20.057 12.3249 20 12.5675 20 12.8L20 17C20 17.5523 19.5523 18 19 18L5 18C4.4477 18 4 17.5523 4 17L4 12.8C4 12.5675 3.943 12.3249 3.8261 12.0425C3.7048 11.7498 3.5384 11.4566 3.3325 11.0974C3.1384 10.7589 2.9048 10.3543 2.7261 9.9227C2.543 9.4806 2.4 8.972 2.4 8.4L2.4 2C2.4 1.4477 2.8477 1 3.4 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8.305 5.74L12 11.5L15.695 5.74M12 11.5L12 17"/>
      <path d="M13.5 11.5C13.5 12.3285 12.8285 13 12 13C11.1715 13 10.5 12.3285 10.5 11.5C10.5 10.6715 11.1715 10 12 10C12.8285 10 13.5 10.6715 13.5 11.5ZM12 23L22 23C22.5523 23 23 22.5523 23 22L23 16C23 14.3431 21.6569 13 20 13C18.3431 13 17 14.3431 17 16L7 16C7 14.3431 5.6569 13 4 13C2.3431 13 1 14.3431 1 16L1 22C1 22.5523 1.4477 23 2 23Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
