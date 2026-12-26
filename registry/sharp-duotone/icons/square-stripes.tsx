import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareStripes({ size = 24, ...props }: IconProps) {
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
      <path d="M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M11.5858 2L14.4142 2L2 14.4142L2 11.5858ZM17.5858 2L20.4142 2L2 20.4142L2 17.5858ZM22 3.5858L22 6.4142L6.4142 22L3.5858 22ZM22 9.5858L22 12.4142L12.4142 22L9.5858 22Z" fill="currentColor"/>
    </svg>
  )
}
