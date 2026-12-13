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
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M1 8C1 5.2386 3.2386 3 6 3L18 3C20.7614 3 23 5.2386 23 8L23 16C23 18.7614 20.7614 21 18 21L6 21C3.2386 21 1 18.7614 1 16L1 8Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 8C2 5.7909 3.7909 4 6 4L18 4C20.2091 4 22 5.7909 22 8L22 16C22 18.2091 20.2091 20 18 20L6 20C3.7909 20 2 18.2091 2 16L2 8ZM12 8C13.1046 8 14 8.8954 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.8954 10.8954 8 12 8ZM8 20C8 17.7909 9.7909 16 12 16C14.2091 16 16 17.7909 16 20"/>
    </svg>
  )
}
