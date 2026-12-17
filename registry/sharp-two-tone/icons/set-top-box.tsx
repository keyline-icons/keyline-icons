import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SetTopBox({ size = 24, ...props }: IconProps) {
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
      <path d="M2 5L22 5C22.5523 5 23 5.4477 23 6L23 16C23 16.5523 22.5523 17 22 17L2 17C1.4477 17 1 16.5523 1 16L1 6C1 5.4477 1.4477 5 2 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 6L22 6L22 16L2 16L2 6ZM6 16V19M18 16V19M5 11H12"/>
      <path d="M17 10C17.5523 10 18 10.4477 18 11C18 11.5523 17.5523 12 17 12C16.4477 12 16 11.5523 16 11C16 10.4477 16.4477 10 17 10Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
