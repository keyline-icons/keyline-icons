import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineWeight({ size = 24, ...props }: IconProps) {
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
      <path d="M3 4L21 4" strokeOpacity="0.4"/>
      <path d="M2 10C2 8.8954 2.8954 8 4 8L20 8C21.1046 8 22 8.8954 22 10C22 11.1046 21.1046 12 20 12L4 12C2.8954 12 2 11.1046 2 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 18C2 16.3431 3.3431 15 5 15L19 15C20.6569 15 22 16.3431 22 18C22 19.6569 20.6569 21 19 21L5 21C3.3431 21 2 19.6569 2 18Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
