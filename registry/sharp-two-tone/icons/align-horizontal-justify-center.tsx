import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AlignHorizontalJustifyCenter({ size = 24, ...props }: IconProps) {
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
      <path d="M13 1L13 23L11 23L11 1ZM9 12L9 18C9 18.5523 8.5523 19 8 19L3 19C2.4477 19 2 18.5523 2 18L2 6C2 5.4477 2.4477 5 3 5L8 5C8.5523 5 9 5.4477 9 6ZM22 12L22 18C22 18.5523 21.5523 19 21 19L16 19C15.4477 19 15 18.5523 15 18L15 6C15 5.4477 15.4477 5 16 5L21 5C21.5523 5 22 5.4477 22 6Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 6L8 6L8 18L3 18ZM12 1L12 23M16 6L21 6L21 18L16 18Z"/>
    </svg>
  )
}
