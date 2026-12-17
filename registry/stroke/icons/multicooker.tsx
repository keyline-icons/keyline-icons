import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Multicooker({ size = 24, ...props }: IconProps) {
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
      <path d="M10 5V4C10 3.4477 10.4477 3 11 3H13C13.5523 3 14 3.4477 14 4V5M4 9C4 6.7909 7.5817 5 12 5C16.4183 5 20 6.7909 20 9M2 9H22M3 9V18C3 19.6569 4.3431 21 6 21H18C19.6569 21 21 19.6569 21 18V9M10 13L14 13C14.5523 13 15 13.4477 15 14L15 16C15 16.5523 14.5523 17 14 17L10 17C9.4477 17 9 16.5523 9 16L9 14C9 13.4477 9.4477 13 10 13Z"/>
    </svg>
  )
}
