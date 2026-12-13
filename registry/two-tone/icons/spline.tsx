import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Spline({ size = 24, ...props }: IconProps) {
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
      <path d="M3 13L6 13C7.1046 13 8 13.8954 8 15L8 18C8 19.1046 7.1046 20 6 20L3 20C1.8954 20 1 19.1046 1 18L1 15C1 13.8954 1.8954 13 3 13ZM18 4L21 4C22.1046 4 23 4.8954 23 6L23 9C23 10.1046 22.1046 11 21 11L18 11C16.8954 11 16 10.1046 16 9L16 6C16 4.8954 16.8954 4 18 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 14L6 14C6.5523 14 7 14.4477 7 15L7 18C7 18.5523 6.5523 19 6 19L3 19C2.4477 19 2 18.5523 2 18L2 15C2 14.4477 2.4477 14 3 14ZM18 5L21 5C21.5523 5 22 5.4477 22 6L22 9C22 9.5523 21.5523 10 21 10L18 10C17.4477 10 17 9.5523 17 9L17 6C17 5.4477 17.4477 5 18 5ZM7 16.5C15.5 16.5 8.5 7.5 17 7.5"/>
      <path d="M16 15.5C16.8284 15.5 17.5 16.1716 17.5 17C17.5 17.8284 16.8284 18.5 16 18.5C15.1716 18.5 14.5 17.8284 14.5 17C14.5 16.1716 15.1716 15.5 16 15.5ZM8 5.5C8.8284 5.5 9.5 6.1716 9.5 7C9.5 7.8284 8.8284 8.5 8 8.5C7.1716 8.5 6.5 7.8284 6.5 7C6.5 6.1716 7.1716 5.5 8 5.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
