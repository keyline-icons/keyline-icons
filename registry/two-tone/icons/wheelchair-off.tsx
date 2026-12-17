import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WheelchairOff({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4C13 2.9 12.1046 2 11 2C9.8954 2 9 2.9 9 4C9 5.1 9.8954 6 11 6C12.1046 6 13 5.1 13 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14.6944 19.73C13.639 20.55 12.3386 21 11 21C8.8311 21 6.9309 19.8475 5.8769 18.1231M11 13L11 14C11 14.55 11.4477 15 12 15L15.8524 15C16.7061 15 17.4657 15.54 17.7435 16.35L19 20M22 2L2 22"/>
      <path d="M5.3404 13.0028C5.6794 12.0431 6.2562 11.1966 7 10.53" strokeOpacity="0.4"/>
    </svg>
  )
}
