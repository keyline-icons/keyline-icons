import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WhistleOff({ size = 24, ...props }: IconProps) {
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
      <path d="M15.9552 15.9552C15.5862 16.6028 15.1296 17.1937 14.6016 17.7116C13.1595 19.126 11.1808 20 9 20C6.7909 20 4.7909 19.1046 3.3431 17.6569C1.8954 16.2091 1 14.2091 1 12C1 9.7912 1.8964 7.7899 3.3431 6.3431C3.8478 5.8385 4.4199 5.4008 5.0448 5.0448ZM8.5311 8.5311C6.8198 8.7602 5.5 10.226 5.5 12C5.5 13.933 7.067 15.5 9 15.5C10.774 15.5 12.2398 14.1802 12.4689 12.4689ZM10.5 12C10.5 12.8284 9.8284 13.5 9 13.5C8.1716 13.5 7.5 12.8284 7.5 12C7.5 11.1716 8.1716 10.5 9 10.5C9.8284 10.5 10.5 11.1716 10.5 12ZM7.7535 4.0966C8.1597 4.033 8.576 4 9 4L13 4C13.5523 4 14 4.4477 14 5L14 8L16 8L16 5C16 4.4477 16.4477 4 17 4L22 4C22.5523 4 23 4.4477 23 5L23 9C23 9.4037 22.7572 9.7678 22.3846 9.9231L16.1696 12.5126Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
