import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Terrain({ size = 24, ...props }: IconProps) {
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
      <path d="M22 11.2L12 16.2L2 11.2L2 16.12L12 21L22 16.12Z" fill="currentColor" stroke="none"/>
      <path d="M2 11.2L8.5 3L12.4 8L15 5L22 11.2L22 16.12L12 21L2 16.12L2 11.2ZM2 11.2L12 16.2L22 11.2M12 16.2L12 21"/>
    </svg>
  )
}
