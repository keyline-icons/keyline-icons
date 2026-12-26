import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Nozzle({ size = 24, ...props }: IconProps) {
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
      <path d="M5 4C5 3.4477 5.4477 3 6 3L18 3C18.5523 3 19 3.4477 19 4L19 8.8169C19 8.9351 18.9581 9.0495 18.8817 9.1398L12.3817 16.8229C12.182 17.059 11.818 17.059 11.6183 16.8229L5.1183 9.1398C5.0419 9.0495 5 8.9351 5 8.8169ZM5 9L19 9M3 21L21 21"/>
    </svg>
  )
}
