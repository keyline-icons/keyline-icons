import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageBackground({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L12 2ZM12 6C10.067 6 8.5 7.567 8.5 9.5C8.5 11.433 10.067 13 12 13C13.933 13 15.5 11.433 15.5 9.5C15.5 7.567 13.933 6 12 6ZM6 20L18 20L18 16C18 15.4477 17.5523 15 17 15L7 15C6.4477 15 6 15.4477 6 16L6 20ZM4 6.2858L4 9.1142L9.1142 4L6.2858 4L4 6.2858ZM4 11.9358L4 14.7642L6.4071 12.3571L4.9929 10.9429L4 11.9358ZM20 11.4142L20 8.5858L17.1429 11.4429L18.5571 12.8571L20 11.4142ZM20 5.4142L20 4L18.5858 4L16.7929 5.7929L18.2071 7.2071L20 5.4142Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
