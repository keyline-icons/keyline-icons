import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Drill({ size = 24, ...props }: IconProps) {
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
      <path d="M15 3.5L19 3.5L19 8.5L15 8.5M19 6L23 6M7 10L5 19L10 19L11 10M10.5556 14L14 14M7.5 19C7.5 21 6 22 4 22L1 22" strokeOpacity="0.4"/>
      <path d="M10.5 1L15 1C15.5523 1 16 1.4477 16 2L16 10C16 10.5523 15.5523 11 15 11L6 11C3.2386 11 1 8.7614 1 6C1 3.2386 3.2386 1 6 1Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
