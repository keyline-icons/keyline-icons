import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EaselChart({ size = 24, ...props }: IconProps) {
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
      <path d="M12 17L4 17C3.4477 17 3 16.5523 3 16L3 5C3 3.3431 4.3431 2 6 2L18 2C19.6569 2 21 3.3431 21 5L21 16C21 16.5523 20.5523 17 20 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 16L22 16M8 16L6.5 21M16 16L17.5 21M12 16L12 19"/>
      <path d="M7 12L7 10C7 9.4477 7.4477 9 8 9C8.5523 9 9 9.4477 9 10L9 12C9 12.5523 8.5523 13 8 13C7.4477 13 7 12.5523 7 12ZM11 12L11 8.5C11 7.9477 11.4477 7.5 12 7.5C12.5523 7.5 13 7.9477 13 8.5L13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12ZM15 12L15 7C15 6.4477 15.4477 6 16 6C16.5523 6 17 6.4477 17 7L17 12C17 12.5523 16.5523 13 16 13C15.4477 13 15 12.5523 15 12Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
