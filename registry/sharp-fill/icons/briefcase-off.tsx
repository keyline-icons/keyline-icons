import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BriefcaseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M22 22L2 22C1.4477 22 1 21.5523 1 21L1 6.5C1 5.9477 1.4477 5.5 2 5.5L5.5 5.5L7.5 7.5L3 7.5L3 9.8797C4.7671 10.6494 7.8518 11.1136 11.1794 11.1794L13.5 13.5L13.5 14.5L10.5 14.5L10.5 13.1616C9.8284 13.1384 9.1583 13.0992 8.5 13.0435L8.5 15.5C8.5 16.0523 8.9477 16.5 9.5 16.5L14.5 16.5C15.0523 16.5 15.5 16.0523 15.5 15.5ZM9.1569 5.5L22 5.5C22.5523 5.5 23 5.9477 23 6.5L23 19.3431L14.7517 11.0948C17.313 10.9187 19.5812 10.4977 21 9.8797L21 7.5L11.1569 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M8.25 3L15.75 3L15.75 6.5M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
