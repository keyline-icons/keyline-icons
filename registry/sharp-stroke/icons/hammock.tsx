import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Hammock({ size = 24, ...props }: IconProps) {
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
      <path d="M4.5656 3.3297L5.5 6L2 11.5C2 16.1944 6.4772 20 12 20C17.5228 20 22 16.1944 22 11.5L18.5 6L19.4344 3.3297M2 11.5L10 11.5C10.6 13.9 12.1 15.5 14.6 15.5L20.8233 15.5M5.5 6L10 11.5M18.5 6L14.4 11.5L22 11.5"/>
    </svg>
  )
}
