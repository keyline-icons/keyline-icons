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
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22 1L22 23L20 23L20 1ZM9 12L9 16C9 16.5523 8.5523 17 8 17L3 17C2.4477 17 2 16.5523 2 16L2 8C2 7.4477 2.4477 7 3 7L8 7C8.5523 7 9 7.4477 9 8ZM18 12L18 20C18 20.5523 17.5523 21 17 21L12 21C11.4477 21 11 20.5523 11 20L11 4C11 3.4477 11.4477 3 12 3L17 3C17.5523 3 18 3.4477 18 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 8L8 8L8 16L3 16ZM12 4L17 4L17 20L12 20ZM21 1L21 23"/>
    </svg>
  )
}
