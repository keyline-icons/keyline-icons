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
      <path d="M21.88 22L2 22C1.4477 22 1 21.5523 1 21L1 6.5C1 5.9477 1.4477 5.5 2 5.5L5.38 5.5L7.38 7.5L3 7.5L3 9.8797C4.7454 10.6399 7.7762 11.1021 11.0568 11.1768L13.5 13.62L13.5 14.5L10.5 14.5L10.5 13.1616C9.8284 13.1384 9.1583 13.0992 8.5 13.0435L8.5 15.5C8.5 16.0523 8.9477 16.5 9.5 16.5L14.5 16.5C15.0139 16.5 15.4372 16.1124 15.4936 15.6136ZM16.75 5.5L22 5.5C22.5523 5.5 23 5.9477 23 6.5L23 19.3431L14.7517 11.0948C17.313 10.9187 19.5812 10.4977 21 9.8797L21 7.5L11.1569 7.5L9.1569 5.5L14.75 5.5L14.75 4L8.25 4L8.25 2L15.75 2C16.3023 2 16.75 2.4477 16.75 3Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
