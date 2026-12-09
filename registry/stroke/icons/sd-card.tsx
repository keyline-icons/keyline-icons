import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SdCard({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.5858 6.4142L7.4142 2.5858C7.7893 2.2107 8.298 2 8.8284 2L19 2C20.1046 2 21 2.8954 21 4L21 20C21 21.1046 20.1046 22 19 22L5 22C3.8954 22 3 21.1046 3 20L3 7.8284C3 7.298 3.2107 6.7893 3.5858 6.4142ZM9 7L9 11M13 7L13 11M17 7L17 11"/>
    </svg>
  )
}
