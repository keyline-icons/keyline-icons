import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Kayak({ size = 24, ...props }: IconProps) {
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
      <path d="M7 2C8.8 4.5 11 7.5 11 10.5L11 13.5C11 16.5 8.8 19.5 7 22C5.2 19.5 3 16.5 3 13.5L3 10.5C3 7.5 5.2 4.5 7 2ZM7 10L7 14M15.5 3L21.5 3M18.5 3L18.5 13M18.5 13C19.7 14 21 15.5 21 18L21 22L16 22L16 18C16 15.5 17.3 14 18.5 13Z"/>
    </svg>
  )
}
