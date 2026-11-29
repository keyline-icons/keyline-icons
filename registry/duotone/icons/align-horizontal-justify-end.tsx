import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyEnd({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9 12L9 14C9 15.6569 7.6569 17 6 17L5 17C3.3431 17 2 15.6569 2 14L2 10C2 8.3431 3.3431 7 5 7L6 7C7.6569 7 9 8.3431 9 10ZM18 12L18 18C18 19.6569 16.6569 21 15 21L14 21C12.3431 21 11 19.6569 11 18L11 6C11 4.3431 12.3431 3 14 3L15 3C16.6569 3 18 4.3431 18 6Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M22 2L22 22C22 22.5523 21.5523 23 21 23C20.4477 23 20 22.5523 20 22L20 2C20 1.4477 20.4477 1 21 1C21.5523 1 22 1.4477 22 2Z" fill="currentColor"/>
    </svg>
  )
}
