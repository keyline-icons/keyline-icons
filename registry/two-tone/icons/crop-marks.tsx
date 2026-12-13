import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CropMarks({ size = 24, ...props }: IconProps) {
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
      <path d="M6 8C6 6.8954 6.8954 6 8 6L16 6C17.1046 6 18 6.8954 18 8L18 16C18 17.1046 17.1046 18 16 18L8 18C6.8954 18 6 17.1046 6 16L6 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 8C7 7.4477 7.4477 7 8 7L16 7C16.5523 7 17 7.4477 17 8L17 16C17 16.5523 16.5523 17 16 17L8 17C7.4477 17 7 16.5523 7 16L7 8ZM7 2L7 3M7 21L7 22M2 7L3 7M21 7L22 7M17 2L17 3M17 21L17 22M2 17L3 17M21 17L22 17"/>
    </svg>
  )
}
