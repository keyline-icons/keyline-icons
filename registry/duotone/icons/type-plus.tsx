import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TypePlus({ size = 24, ...props }: IconProps) {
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
      <path d="M2 6L2 5C2 3.8954 2.8954 3 4 3L16 3C17.1046 3 18 3.8954 18 5L18 6M10 3L10 21M6 21L14 21" strokeOpacity="0.4"/>
      <path d="M19 14L19 20M16 17L22 17"/>
    </svg>
  )
}
