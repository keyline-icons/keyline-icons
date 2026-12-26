import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Dimensions({ size = 24, ...props }: IconProps) {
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
      <path d="M9 13C9 10.7909 10.7909 9 13 9L19 9C21.2091 9 23 10.7909 23 13L23 19C23 21.2091 21.2091 23 19 23L13 23C10.7909 23 9 21.2091 9 19Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 13C10 11.3431 11.3431 10 13 10L19 10C20.6569 10 22 11.3431 22 13L22 19C22 20.6569 20.6569 22 19 22L13 22C11.3431 22 10 20.6569 10 19ZM10 4L22 4M4 10L4 22M2 10L6 10M2 22L6 22M10 2L10 6M22 2L22 6"/>
    </svg>
  )
}
