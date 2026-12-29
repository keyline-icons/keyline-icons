import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UsersX({ size = 24, ...props }: IconProps) {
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
      <path d="M17.412 13.082L18.333 13.471C20.554 14.409 22 16.589 22 19L22 20C22 20.552 21.552 21 21 21L20 21M15.7071 2.7071L22.2929 9.2929M22.2929 2.7071L15.7071 9.2929"/>
      <path d="M8 12L10 12C13.728 12 17 15.272 17 19L17 21C17 21.552 16.552 22 16 22L2 22C1.448 22 1 21.552 1 21L1 19C1 15.272 4.272 12 8 12ZM9 2C11.071 2 13 3.929 13 6C13 8.071 11.071 10 9 10C6.929 10 5 8.071 5 6C5 3.929 6.929 2 9 2Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
