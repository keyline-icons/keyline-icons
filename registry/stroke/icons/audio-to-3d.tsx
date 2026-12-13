import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AudioTo3d({ size = 24, ...props }: IconProps) {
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
      <path d="M15.3292 10.1584C15.7515 9.9472 16.2485 9.9472 16.6708 10.1584L21.1708 12.4084C21.679 12.6624 22 13.1818 22 13.75L22 18.25C22 18.8182 21.679 19.3376 21.1708 19.5916L16.6708 21.8416C16.2485 22.0528 15.7515 22.0528 15.3292 21.8416L10.8292 19.5916C10.321 19.3376 10 18.8182 10 18.25L10 13.75C10 13.1818 10.321 12.6624 10.8292 12.4084L15.3292 10.1584ZM10.3 12.9729L16 15.8229L21.7 12.9729M16 15.8229L16 22M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5"/>
    </svg>
  )
}
