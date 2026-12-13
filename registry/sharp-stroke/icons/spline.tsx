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
      <path d="M2 14L7 14L7 19L2 19L2 14ZM17 5L22 5L22 10L17 10L17 5ZM7 16.5C15.5 16.5 8.5 7.5 17 7.5"/>
      <path d="M16 15.5C16.8284 15.5 17.5 16.1716 17.5 17C17.5 17.8284 16.8284 18.5 16 18.5C15.1716 18.5 14.5 17.8284 14.5 17C14.5 16.1716 15.1716 15.5 16 15.5ZM8 5.5C8.8284 5.5 9.5 6.1716 9.5 7C9.5 7.8284 8.8284 8.5 8 8.5C7.1716 8.5 6.5 7.8284 6.5 7C6.5 6.1716 7.1716 5.5 8 5.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
