import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Windsock({ size = 24, ...props }: IconProps) {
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
      <path d="M3 23L3 11.1588L3 2.0012L9 2.7274L15 3.6137L21 4.5L21 8.5L15 9.3863L9 10.2726L3 11.1588M9 2.7274L9 10.2726M15 3.6137L15 9.3863" fill="none"/>
    </svg>
  )
}
