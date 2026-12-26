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
      <path d="M5 14.268L5 12.8C5 11.1909 3.4 10.0091 3.4 8.4L3.4 2L20.6 2L20.6 8.4C20.6 10.0091 19 11.1909 19 12.8L19 14.268M8.305 5.74L12 11.5L15.695 5.74M12 11.5L12 17"/>
      <path d="M13.5 11.5C13.5 12.3285 12.8285 13 12 13C11.1715 13 10.5 12.3285 10.5 11.5C10.5 10.6715 11.1715 10 12 10C12.8285 10 13.5 10.6715 13.5 11.5ZM12 23L22 23C22.5523 23 23 22.5523 23 22L23 16C23 14.3431 21.6569 13 20 13C18.3431 13 17 14.3431 17 16L7 16C7 14.3431 5.6569 13 4 13C2.3431 13 1 14.3431 1 16L1 22C1 22.5523 1.4477 23 2 23Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
