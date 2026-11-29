import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LaptopOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.8715 20.8715C20.5957 20.9551 20.3031 21 20 21L4 21C2.3431 21 1 19.6569 1 18L1 16.5C1 15.6716 1.6716 15 2.5 15L3 15L3 6C3 5.1716 3.3358 4.4216 3.8787 3.8787ZM19.2929 15.0503L8.9497 4.7071C8.7622 4.5196 8.6568 4.2652 8.6568 4C8.6568 3.4477 9.1045 3 9.6568 3L18 3C19.6569 3 21 4.3431 21 6L21 14.3432C21 14.8955 20.5523 15.3432 20 15.3432C19.7348 15.3432 19.4804 15.2378 19.2929 15.0503Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 16V6C4 5.4477 4.2239 4.9477 4.5858 4.5858M20 20H4C2.8954 20 2 19.1046 2 18V16.5C2 16.2239 2.2239 16 2.5 16H16M2 2L22 22"/>
    </svg>
  )
}
