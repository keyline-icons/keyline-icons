import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ScaleDown({ size = 24, ...props }: IconProps) {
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
      <path d="M2 13C2 11.3431 3.3431 10 5 10L11 10C12.6569 10 14 11.3431 14 13L14 19C14 20.6569 12.6569 22 11 22L5 22C3.3431 22 2 20.6569 2 19L2 13Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 6L3 6C3 4.3431 4.3431 3 6 3L6 3M10 3L12 3M21 12L21 14M21 18L21 18C21 19.6569 19.6569 21 18 21L18 21" strokeOpacity="0.4"/>
      <path d="M21 3L16.6 7.4M16 4L16 7.5C16 7.7761 16.2239 8 16.5 8L20 8"/>
    </svg>
  )
}
