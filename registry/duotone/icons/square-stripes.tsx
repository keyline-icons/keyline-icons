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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M11.5858 2L14.4142 2L2 14.4142L2 11.5858ZM17.5858 2L18 2C18.6969 2 19.3521 2.1782 19.9227 2.4915L2.4915 19.9227C2.1782 19.3521 2 18.6969 2 18L2 17.5858ZM21.5085 4.0773C21.8218 4.6479 22 5.3031 22 6L22 6.4142L6.4142 22L6 22C5.3031 22 4.6479 21.8218 4.0773 21.5085ZM22 9.5858L22 12.4142L12.4142 22L9.5858 22Z" fill="currentColor"/>
    </svg>
  )
}
