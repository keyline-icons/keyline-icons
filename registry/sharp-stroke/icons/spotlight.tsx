import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Spotlight({ size = 24, ...props }: IconProps) {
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
      <path d="M9.8 2L14.2 2L16 7L8 7L9.8 2ZM12 16C16.9707 16 21 17.3431 21 19C21 20.6569 16.9707 22 12 22C7.0293 22 3 20.6569 3 19C3 17.3431 7.0293 16 12 16ZM7.75 10.35L3.8432 17.7321M16.25 10.35L20.1568 17.7321"/>
    </svg>
  )
}
