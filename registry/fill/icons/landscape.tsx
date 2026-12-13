import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Landscape({ size = 24, ...props }: IconProps) {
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
      <path d="M1 8C1 5.2386 3.2386 3 6 3L18 3C20.7614 3 23 5.2386 23 8L23 16C23 18.7614 20.7614 21 18 21L6 21C3.2386 21 1 18.7614 1 16L1 8ZM12 7C10.3431 7 9 8.3431 9 10C9 11.6569 10.3431 13 12 13C13.6569 13 15 11.6569 15 10C15 8.3431 13.6569 7 12 7ZM7.101 19L16.899 19C16.4238 16.672 14.376 15 12 15C9.624 15 7.5762 16.672 7.101 19Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
