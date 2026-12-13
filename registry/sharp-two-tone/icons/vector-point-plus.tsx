import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M8 6L14 6C14.5523 6 15 6.4477 15 7L15 13C15 13.5523 14.5523 14 14 14L8 14C7.4477 14 7 13.5523 7 13L7 7C7 6.4477 7.4477 6 8 6Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 7L14 7L14 13L8 13L8 7ZM2 19L2 18C2 14 4.5 10 8 10M14 10C18 10 22 8 22 4L22 3M19 13L19 21M15 17L23 17"/>
    </svg>
  )
}
