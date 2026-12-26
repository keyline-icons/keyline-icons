import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarDoor({ size = 24, ...props }: IconProps) {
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
      <path d="M12 22L2 22C1.4477 22 1 21.5523 1 21L1 11C1 10.9262 1.0082 10.8525 1.0244 10.7805L2.8244 2.7805C2.9271 2.3242 3.3323 2 3.8 2L11.4 2C11.6294 2 11.8519 2.0789 12.03 2.2234L22.63 10.8234C22.8641 11.0133 23 11.2986 23 11.6L23 21C23 21.5523 22.5523 22 22 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3.25 10L4.6 4L11.0454 4L18.4407 10Z" fill="currentColor" stroke="none"/>
      <path d="M5 15L10 15"/>
    </svg>
  )
}
