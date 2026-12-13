import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M17 3L20 3C20.5523 3 21 3.4477 21 4L21 7C21 7.5523 20.5523 8 20 8L17 8C16.4477 8 16 7.5523 16 7L16 4C16 3.4477 16.4477 3 17 3ZM4 16L7 16C7.5523 16 8 16.4477 8 17L8 20C8 20.5523 7.5523 21 7 21L4 21C3.4477 21 3 20.5523 3 20L3 17C3 16.4477 3.4477 16 4 16ZM3.9372 15.9989C2.2207 12.538 2.9044 8.3677 5.636 5.636C8.3677 2.9044 12.538 2.2207 15.9989 3.9372M20.0628 8.0011C21.7793 11.462 21.0956 15.6323 18.364 18.364C15.6323 21.0956 11.462 21.7793 8.0011 20.0628"/>
    </svg>
  )
}
