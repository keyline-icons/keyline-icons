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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 13L7 13C7.5523 13 8 13.4477 8 14L8 19C8 19.5523 7.5523 20 7 20L2 20C1.4477 20 1 19.5523 1 19L1 14C1 13.4477 1.4477 13 2 13ZM17 4L22 4C22.5523 4 23 4.4477 23 5L23 10C23 10.5523 22.5523 11 22 11L17 11C16.4477 11 16 10.5523 16 10L16 5C16 4.4477 16.4477 4 17 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 14L7 14L7 19L2 19L2 14ZM17 5L22 5L22 10L17 10L17 5ZM7 16.5C15.5 16.5 8.5 7.5 17 7.5"/>
      <path d="M16 15.5C16.8284 15.5 17.5 16.1716 17.5 17C17.5 17.8284 16.8284 18.5 16 18.5C15.1716 18.5 14.5 17.8284 14.5 17C14.5 16.1716 15.1716 15.5 16 15.5ZM8 5.5C8.8284 5.5 9.5 6.1716 9.5 7C9.5 7.8284 8.8284 8.5 8 8.5C7.1716 8.5 6.5 7.8284 6.5 7C6.5 6.1716 7.1716 5.5 8 5.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
