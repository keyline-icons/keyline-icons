import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarBattery({ size = 24, ...props }: IconProps) {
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
      <path d="M19 7L22 7C22.5523 7 23 7.4477 23 8L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 8C1 7.4477 1.4477 7 2 7L5 7L5 6L5 4C5 3.4477 5.4477 3 6 3L10 3C10.5523 3 11 3.4477 11 4L11 7L12 7L13 7L13 6L13 4C13 3.4477 13.4477 3 14 3L18 3C18.5523 3 19 3.4477 19 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 8L22 8L22 20L2 20ZM6 8L6 4L10 4L10 8M14 8L14 4L18 4L18 8M8 11L8 17M5 14L11 14M13 14L19 14"/>
    </svg>
  )
}
