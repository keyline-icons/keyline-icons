import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Compress({ size = 24, ...props }: IconProps) {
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
      <path d="M8 9C8 8.4477 8.4477 8 9 8L15 8C15.5523 8 16 8.4477 16 9L16 15C16 15.5523 15.5523 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 9Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 9L15 9L15 15L9 15L9 9ZM8.7071 1.7071L12 5L15.2929 1.7071M8.7071 22.2929L12 19L15.2929 22.2929M1.7071 8.7071L5 12L1.7071 15.2929M22.2929 8.7071L19 12L22.2929 15.2929"/>
    </svg>
  )
}
