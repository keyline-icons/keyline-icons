import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Grid2x2Minus({ size = 24, ...props }: IconProps) {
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
      <path d="M5 2L17 2C19.2091 2 21 3.7909 21 6L21 10C21 11.6569 19.6569 13 18 13L12 13L12 19C12 20.6569 10.6569 22 9 22L5 22C2.7909 22 1 20.2091 1 18L1 6C1 3.7909 2.7909 2 5 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12L18 12C19.1046 12 20 11.1046 20 10L20 6C20 4.3431 18.6569 3 17 3L5 3C3.3431 3 2 4.3431 2 6L2 18C2 19.6569 3.3431 21 5 21L9 21C10.1046 21 11 20.1046 11 19L11 3M16 20L22 20"/>
    </svg>
  )
}
