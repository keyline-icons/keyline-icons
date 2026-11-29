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
      <path d="M22 22L2 22C1.4477 22 1 21.5523 1 21L1 6.5C1 5.9477 1.4477 5.5 2 5.5L5.5 5.5ZM16.75 5.5L22 5.5C22.5523 5.5 23 5.9477 23 6.5L23 19.3431L9.1569 5.5L14.75 5.5L14.75 4L8.25 4L8.25 2L15.75 2C16.3023 2 16.75 2.4477 16.75 3Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 10.5C4.0312 11.6425 8.1252 12.2049 12.1871 12.1871M9.5 12.1132L9.5 15.5L14.5 15.5L14.5 14.5M21 21L2 21L2 6.5L6.5 6.5M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
