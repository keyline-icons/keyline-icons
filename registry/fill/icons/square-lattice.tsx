import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareLattice({ size = 24, ...props }: IconProps) {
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
      <path d="M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18ZM17.4142 4L14.5858 4L12 6.5858L9.4142 4L6.5858 4L10.5858 8L8 10.5858L4 6.5858L4 9.4142L6.5858 12L4 14.5858L4 17.4142L8 13.4142L10.5858 16L6.5858 20L9.4142 20L12 17.4142L14.5858 20L17.4142 20L13.4142 16L16 13.4142L20 17.4142L20 14.5858L17.4142 12L20 9.4142L20 6.5858L16 10.5858L13.4142 8ZM12 9.4142L9.4142 12L12 14.5858L14.5858 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
