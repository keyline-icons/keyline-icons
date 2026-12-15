import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Network({ size = 24, ...props }: IconProps) {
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
      <path d="M18 2L6 2C5.4477 2 5 2.4477 5 3L5 12C5 12.5523 5.4477 13 6 13L18 13C18.5523 13 19 12.5523 19 12L19 3C19 2.4477 18.5523 2 18 2ZM14.8284 20.8284C15.5512 20.1057 16 19.0986 16 18C16 16.9014 15.5512 15.8943 14.8284 15.1716C14.1057 14.4488 13.0986 14 12 14C10.9014 14 9.8943 14.4488 9.1716 15.1716C8.4488 15.8943 8 16.9014 8 18C8 19.0986 8.4488 20.1057 9.1716 20.8284C9.8943 21.5512 10.9014 22 12 22C13.0986 22 14.1057 21.5512 14.8284 20.8284Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 3L18 3L18 12L6 12ZM15 18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18C9 16.3431 10.3431 15 12 15C13.6569 15 15 16.3431 15 18ZM12 12L12 15M1 18L9 18M15 18L23 18"/>
    </svg>
  )
}
