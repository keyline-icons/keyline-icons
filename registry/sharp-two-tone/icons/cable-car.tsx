import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CableCar({ size = 24, ...props }: IconProps) {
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
      <path d="M12 9L16 9C18.2092 9 20 10.7908 20 13L20 15L20 18C20 20.2092 18.2092 22 16 22L8 22C5.7908 22 4 20.2092 4 18L4 15L4 13C4 10.7908 5.7908 9 8 9Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.1961 7.1608L12 5L22.8167 2.9831M12 5L12 15M8 10L16 10C17.6569 10 19 11.3431 19 13L19 15L19 18C19 19.6569 17.6569 21 16 21L8 21C6.3431 21 5 19.6569 5 18L5 15L5 13C5 11.3431 6.3431 10 8 10ZM5 15L12 15L19 15"/>
    </svg>
  )
}
