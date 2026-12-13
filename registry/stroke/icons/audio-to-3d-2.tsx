import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AudioTo3d2({ size = 24, ...props }: IconProps) {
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
      <path d="M15 8L21.8107 17.4374C22.1756 17.9431 21.9937 18.6558 21.4311 18.9248L15 22L8.5689 18.9248C8.0063 18.6558 7.8244 17.9431 8.1893 17.4374L15 8ZM15 8L15 22M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5"/>
    </svg>
  )
}
