import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ComputerClassic({ size = 24, ...props }: IconProps) {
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
      <path d="M4 1H20C20.5523 1 21 1.4477 21 2V18C21 18.5523 20.5523 19 20 19H4C3.4477 19 3 18.5523 3 18V2C3 1.4477 3.4477 1 4 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 5H16C16.5523 5 17 5.4477 17 6V10C17 10.5523 16.5523 11 16 11H8C7.4477 11 7 10.5523 7 10V6C7 5.4477 7.4477 5 8 5ZM9 14C9 14.5523 8.5523 15 8 15C7.4477 15 7 14.5523 7 14C7 13.4477 7.4477 13 8 13C8.5523 13 9 13.4477 9 14Z" fill="currentColor" stroke="none"/>
      <path d="M11 14H17M6 22H18"/>
    </svg>
  )
}
