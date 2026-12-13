import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPolygon({ size = 24, ...props }: IconProps) {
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
      <path d="M9.5 2L14.5 2L14.5 7L9.5 7L9.5 2ZM14.5 17L19.5 17L19.5 22L14.5 22L14.5 17ZM4.5 17L9.5 17L9.5 22L4.5 22L4.5 17ZM14.5 6.2L21 10.5L18 17M9.5 6.2L3 10.5L6 17M14.5 19.5L9.5 19.5"/>
    </svg>
  )
}
