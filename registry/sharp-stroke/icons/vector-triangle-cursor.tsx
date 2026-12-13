import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorTriangleCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M4.5 7L4.5 17M16.6057 22L13.8292 13.8225L22 16.7352L18.5448 18.4084L16.6057 22Z"/>
    </svg>
  )
}
