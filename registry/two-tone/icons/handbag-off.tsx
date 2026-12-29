import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandbagOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.2841 20.2841C19.5614 21.3213 18.36 22 17 22L7 22C4.7909 22 3 20.2091 3 18L3 10C3 8.0998 4.3249 6.5091 6.1013 6.1013ZM12 2C14.376 2 16.4238 3.672 16.899 6L17 6C19.2091 6 21 7.7909 21 10L21 14.3431C21 14.7476 20.7564 15.1122 20.3827 15.267C20.009 15.4218 19.5789 15.3363 19.2929 15.0503L8.8119 4.5693C8.6101 4.3674 8.5041 4.089 8.5207 3.804C8.5373 3.5191 8.6749 3.2548 8.8988 3.0779C9.7576 2.3987 10.8397 2 12 2ZM10.2426 6L14.8284 6C14.4047 4.8016 13.2713 4 12 4C11.3082 4 10.6573 4.2374 10.1393 4.6468C9.7412 4.9613 9.1706 4.928 8.8119 4.5693Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19.5619 19.5619C19.0349 20.4243 18.0847 21 17 21L7 21C5.3431 21 4 19.6569 4 18L4 10C4 8.3431 5.3431 7 7 7M2 2L22 22"/>
    </svg>
  )
}
