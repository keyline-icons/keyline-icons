import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseLock({ size = 24, ...props }: IconProps) {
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
      <path d="M2 10.8473L10.7072 3.4703C11.4532 2.8383 12.5468 2.8383 13.2928 3.4703L22 10.8473M4 9.1528L4 19C4 20.1046 4.8954 21 6 21L18 21C19.1046 21 20 20.1046 20 19L20 9.1528M9.5 13L14.5 13C15.0523 13 15.5 13.4477 15.5 14L15.5 16C15.5 16.5523 15.0523 17 14.5 17L9.5 17C8.9477 17 8.5 16.5523 8.5 16L8.5 14C8.5 13.4477 8.9477 13 9.5 13ZM10 13L10 11C10 9.8954 10.8954 9 12 9C13.1046 9 14 9.8954 14 11L14 13"/>
    </svg>
  )
}
