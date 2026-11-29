import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClapperboardOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.8284 20.8284C20.1046 21.5523 19.1046 22 18 22L6 22C3.7908 22 2 20.2092 2 18L2 8L8 8ZM16.9771 7L20 7L20 6C20 5.7773 19.964 5.5651 19.8983 5.3676C19.8324 5.1698 19.7362 4.9852 19.6147 4.8194C19.4931 4.6535 19.3465 4.5069 19.1806 4.3853C19.0148 4.2638 18.8302 4.1676 18.6324 4.1017C18.487 4.0533 18.3337 4.0211 18.1741 4.0074ZM21.7813 15.9673C21.5981 16.1964 21.3162 16.3431 21 16.3431C20.7239 16.3431 20.4739 16.2312 20.2929 16.0502L12.9498 8.7071C12.7688 8.5262 12.6569 8.2762 12.6569 8C12.6569 7.4477 13.1046 7 13.6569 7L14.8229 7L16.0229 4L8.6569 4C8.1046 4 7.6569 3.5523 7.6569 3C7.6569 2.4477 8.1046 2 8.6569 2L17.4766 2C17.4924 1.9996 17.5082 1.9996 17.5241 2L18 2C18.4401 2 18.8655 2.0714 19.2641 2.2041C19.6624 2.3367 20.0323 2.5299 20.363 2.7723C20.6936 3.0146 20.9854 3.3064 21.2277 3.637C21.4701 3.9677 21.6633 4.3376 21.7959 4.7359C21.9286 5.1345 22 5.5599 22 6L22 15.3431C22 15.5792 21.9182 15.7962 21.7813 15.9673Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M20.1213 20.1213C19.5785 20.6642 18.8285 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 5.1715 3.3358 4.4215 3.8787 3.8787M2 2L22 22"/>
    </svg>
  )
}
