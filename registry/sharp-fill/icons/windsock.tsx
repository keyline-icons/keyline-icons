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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14 6.5V9.386V9.682C14 10.178 13.637 10.599 13.146 10.671L11.146 10.967C11.098 10.974 11.049 10.977 11 10.977C10.448 10.977 10 10.53 10 9.977V6.5V3.023C10 2.471 10.448 2.023 11 2.023C11.049 2.023 11.098 2.026 11.146 2.034L13.146 2.329C13.637 2.401 14 2.822 14 3.318V3.614V6.5ZM19.146 3.215L21.146 3.511C21.637 3.583 22 4.004 22 4.5L22 8.5C22 8.996 21.637 9.417 21.146 9.489L17.146 10.08C17.098 10.087 17.049 10.091 17 10.091C16.448 10.091 16 9.643 16 9.091V6.5V3.909C16 3.357 16.448 2.909 17 2.909C17.049 2.909 17.098 2.913 17.146 2.92L19.146 3.215ZM2 8.869V6.58L2.001 2.001C2.001 1.449 2.448 1.001 3.001 1.001C3.041 1.001 3.081 1.004 3.121 1.009L7.12 1.493C7.622 1.553 8 1.98 8 2.485V2.727V6.5V10.273V10.568C8 11.064 7.637 11.485 7.146 11.557L3.146 12.148C3.098 12.155 3.049 12.159 3 12.159C2.448 12.159 2 11.711 2 11.159V8.869Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M3 23V11.159"/>
    </svg>
  )
}
