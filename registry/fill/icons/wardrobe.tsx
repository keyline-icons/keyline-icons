import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Wardrobe({ size = 24, ...props }: IconProps) {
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
      <path d="M3 2L11 2L11 13C11 13.5523 10.5523 14 10 14L4 14C3.4477 14 3 13.5523 3 13L3 2ZM13 2L21 2L21 13C21 13.5523 20.5523 14 20 14L14 14C13.4477 14 13 13.5523 13 13L13 2ZM3 17C3 16.4477 3.4477 16 4 16L20 16C20.5523 16 21 16.4477 21 17L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 17ZM9 8C9 7.4477 8.5523 7 8 7C7.4477 7 7 7.4477 7 8L7 10C7 10.5523 7.4477 11 8 11C8.5523 11 9 10.5523 9 10L9 8ZM17 8C17 7.4477 16.5523 7 16 7C15.4477 7 15 7.4477 15 8L15 10C15 10.5523 15.4477 11 16 11C16.5523 11 17 10.5523 17 10L17 8Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 2M7 20L7 22M17 20L17 22"/>
    </svg>
  )
}
