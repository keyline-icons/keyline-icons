import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VideoUser({ size = 24, ...props }: IconProps) {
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
      <path d="M6.5 9.77C6.5 9.17 7.1106 8.8 7.5813 9.12L11.3339 11.67C11.5554 11.82 11.5554 12.18 11.3339 12.33L7.5813 14.88C7.1106 15.2 6.5 14.83 6.5 14.23L6.5 9.77ZM18 9C19.6569 9 21 10.3431 21 12C21 13.6569 19.6569 15 18 15C16.3431 15 15 13.6569 15 12C15 10.3431 16.3431 9 18 9ZM13 20C13 18.3431 14.3431 17 16 17L20 17C21.6569 17 23 18.3431 23 20C23 20.5523 22.5523 21 22 21L14 21C13.4477 21 13 20.5523 13 20Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4L19 4C20.6569 4 22 5.3431 22 7L22 7M6.5 9.77C6.5 9.17 7.1106 8.8 7.5813 9.12L11.3339 11.67C11.5554 11.82 11.5554 12.18 11.3339 12.33L7.5813 14.88C7.1106 15.2 6.5 14.83 6.5 14.23L6.5 9.77ZM18 10C19.1046 10 20 10.8954 20 12C20 13.1046 19.1046 14 18 14C16.8954 14 16 13.1046 16 12C16 10.8954 16.8954 10 18 10ZM14 20C14 18.8954 14.8954 18 16 18L20 18C21.1046 18 22 18.8954 22 20"/>
    </svg>
  )
}
