import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ReframeVertical({ size = 24, ...props }: IconProps) {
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
      <path d="M3 7C2.4477 7 2 7.4477 2 8L2 16C2 16.5523 2.4477 17 3 17L21 17C21.5523 17 22 16.5523 22 16L22 8C22 7.4477 21.5523 7 21 7L3 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 8L3 16L21 16L21 8L3 8ZM6 5L6 2L8.5 2M10.5 2L13.5 2M15.5 2L18 2L18 5M6 19L6 22L8.5 22M10.5 22L13.5 22M15.5 22L18 22L18 19"/>
    </svg>
  )
}
