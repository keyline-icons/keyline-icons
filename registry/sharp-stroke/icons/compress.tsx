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
      <path d="M9 9L15 9L15 15L9 15L9 9ZM8.7071 1.7071L12 5L15.2929 1.7071M8.7071 22.2929L12 19L15.2929 22.2929M1.7071 8.7071L5 12L1.7071 15.2929M22.2929 8.7071L19 12L22.2929 15.2929"/>
    </svg>
  )
}
