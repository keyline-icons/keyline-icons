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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4 3C4 2.4477 4.4477 2 5 2L19 2C19.5523 2 20 2.4477 20 3L20 9C20 9.2422 19.9121 9.4762 19.7526 9.6585L12.7526 17.6585C12.5627 17.8755 12.2884 18 12 18C11.7116 18 11.4373 17.8755 11.2474 17.6585L4.2474 9.6585C4.0879 9.4762 4 9.2422 4 9Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 8L20 9C20 9.2422 19.9121 9.4762 19.7526 9.6585L12.7526 17.6585C12.5627 17.8755 12.2884 18 12 18C11.7116 18 11.4373 17.8755 11.2474 17.6585L4.2474 9.6585C4.0879 9.4762 4 9.2422 4 9L4 8Z" fill="currentColor" stroke="none"/>
      <path d="M2 21L22 21"/>
    </svg>
  )
}
