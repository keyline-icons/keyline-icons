import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Balcony({ size = 24, ...props }: IconProps) {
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
      <path d="M12 11L6 11C5.4477 11 5 10.5523 5 10L5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8L19 10C19 10.5523 18.5523 11 18 11Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 10L6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10M12 2L12 10M2 14L22 14M2 22L22 22M4 14L4 22M9 14L9 22M15 14L15 22M20 14L20 22"/>
    </svg>
  )
}
