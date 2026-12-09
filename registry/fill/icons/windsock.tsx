import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Windsock({ size = 24, ...props }: IconProps) {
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
      <path d="M14 6.5V9.386V9.682C14 10.178 13.6367 10.599 13.1461 10.671L11.1461 10.967C11.0978 10.974 11.0489 10.977 11 10.977C10.4477 10.977 10 10.53 10 9.977V6.5V3.023C10 2.471 10.4477 2.023 11 2.023C11.0489 2.023 11.0978 2.026 11.1461 2.034L13.1461 2.329C13.6367 2.401 14 2.822 14 3.318V3.614V6.5ZM18.7192 9.848L17.1462 10.08C17.0978 10.087 17.0489 10.091 17 10.091C16.4477 10.091 16 9.643 16 9.091V6.5V3.909C16 3.357 16.4477 2.909 17 2.909C17.0489 2.909 17.0978 2.913 17.1461 2.92L20.2922 3.385C21.2733 3.529 22 4.371 22 5.363V7.637C22 8.629 21.2734 9.471 20.2921 9.615L18.7192 9.848ZM2 5.04V3C2 1.779 3.0845 0.843 4.2924 1.021L7.1461 1.443C7.6366 1.515 8 1.936 8 2.432V2.727V6.5V10.273V10.568C8 11.064 7.6366 11.485 7.1461 11.557L3.1461 12.148C3.0977 12.155 3.0489 12.159 3 12.159C2.4477 12.159 2 11.711 2 11.159V7.079V5.04Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M3 22V11.159"/>
    </svg>
  )
}
