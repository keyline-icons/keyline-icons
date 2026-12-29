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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15.9552 15.9552C15.5862 16.6028 15.1296 17.1937 14.6016 17.7116C13.1595 19.126 11.1808 20 9 20C6.7909 20 4.7909 19.1046 3.3431 17.6569C1.8954 16.2091 1 14.2091 1 12C1 9.7912 1.8964 7.7899 3.3431 6.3431C3.8478 5.8385 4.4199 5.4008 5.0448 5.0448ZM8.5311 8.5311C6.8198 8.7602 5.5 10.226 5.5 12C5.5 13.933 7.067 15.5 9 15.5C10.774 15.5 12.2398 14.1802 12.4689 12.4689ZM10.5 12C10.5 12.8284 9.8284 13.5 9 13.5C8.1716 13.5 7.5 12.8284 7.5 12C7.5 11.1716 8.1716 10.5 9 10.5C9.8284 10.5 10.5 11.1716 10.5 12ZM13 4C13.5523 4 14 4.4477 14 5L14 7C14 7.5523 14.4477 8 15 8C15.5523 8 16 7.5523 16 7L16 5C16 4.4477 16.4477 4 17 4L21 4C22.1046 4 23 4.8954 23 6L23 8.3333C23 9.1407 22.5146 9.8689 21.7692 10.1795L17.2012 12.0828C16.8271 12.2386 16.396 12.1534 16.1095 11.8668L9.9497 5.7071C9.6637 5.4211 9.5782 4.991 9.733 4.6173C9.8878 4.2436 10.2524 4 10.6569 4Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
