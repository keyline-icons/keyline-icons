import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LayerGrid({ size = 24, ...props }: IconProps) {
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
      <path d="M2 9.5014L12 15.1514L22 9.5014L22 14.4986L12 20L2 14.4986Z" fill="currentColor" stroke="none"/>
      <path d="M12 4L22 9.5014L22 14.4986L12 20L2 14.4986L2 9.5014ZM2 9.5014L12 15.1514L22 9.5014M12 15.1514L12 20M17 6.7507L7 12.3264M7 6.7507L17 12.3264"/>
    </svg>
  )
}
