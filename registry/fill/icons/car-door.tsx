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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.5 22L4 22C2.3431 22 1 20.6569 1 19L1 11C1 10.9262 1.0082 10.8525 1.0244 10.7805L2.4732 4.3415C2.7811 2.9726 3.9969 2 5.4 2L10.3361 2C11.2539 2 12.1436 2.3156 12.8562 2.8937L22.0751 10.3732C22.6602 10.8479 23 11.5611 23 12.3146L23 18C23 20.2092 21.2092 22 19 22ZM3.25 10L18.4407 10L11.5962 4.4469C11.2398 4.1578 10.7949 4 10.3361 4L5.4 4C4.9323 4 4.5271 4.3242 4.4244 4.7805ZM6 14C5.4477 14 5 14.4477 5 15C5 15.5523 5.4477 16 6 16L9 16C9.5523 16 10 15.5523 10 15C10 14.4477 9.5523 14 9 14Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
