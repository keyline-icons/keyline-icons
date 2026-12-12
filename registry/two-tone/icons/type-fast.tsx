import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TypeFast({ size = 24, ...props }: IconProps) {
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
      <path d="M9 6L9 5C9 3.8954 9.8954 3 11 3L19 3C20.1046 3 21 3.8954 21 5L21 6M15 3L15 21M12 21L18 21"/>
      <path d="M3 11L11 11M6 16L11 16" strokeOpacity="0.4"/>
    </svg>
  )
}
