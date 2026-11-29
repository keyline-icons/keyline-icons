import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyStart({ size = 24, ...props }: IconProps) {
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
      <path d="M4 1L4 23L2 23L2 1ZM13 12L13 20C13 20.5523 12.5523 21 12 21L7 21C6.4477 21 6 20.5523 6 20L6 4C6 3.4477 6.4477 3 7 3L12 3C12.5523 3 13 3.4477 13 4ZM22 12L22 16C22 16.5523 21.5523 17 21 17L16 17C15.4477 17 15 16.5523 15 16L15 8C15 7.4477 15.4477 7 16 7L21 7C21.5523 7 22 7.4477 22 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 1L3 23M7 4L12 4L12 20L7 20ZM16 8L21 8L21 16L16 16Z"/>
    </svg>
  )
}
