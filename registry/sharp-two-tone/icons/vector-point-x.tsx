import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointX({ size = 24, ...props }: IconProps) {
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
      <path d="M8 5L14 5C14.5523 5 15 5.4477 15 6L15 12C15 12.5523 14.5523 13 14 13L8 13C7.4477 13 7 12.5523 7 12L7 6C7 5.4477 7.4477 5 8 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 6L14 6L14 12L8 12L8 6ZM2 18L2 17C2 13 4.5 9 8 9M14 9C18 9 22 7 22 3L22 2M15.7071 14.7071L22.2929 21.2929M22.2929 14.7071L15.7071 21.2929"/>
    </svg>
  )
}
