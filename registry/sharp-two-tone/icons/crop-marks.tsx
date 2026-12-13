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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6 7C6 6.4477 6.4477 6 7 6L17 6C17.5523 6 18 6.4477 18 7L18 17C18 17.5523 17.5523 18 17 18L7 18C6.4477 18 6 17.5523 6 17L6 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 7L17 7L17 17L7 17L7 7ZM7 1L7 4M7 20L7 23M1 7L4 7M20 7L23 7M17 1L17 4M17 20L17 23M1 17L4 17M20 17L23 17"/>
    </svg>
  )
}
