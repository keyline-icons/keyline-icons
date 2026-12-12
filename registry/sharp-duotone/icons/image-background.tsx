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
      <path d="M12 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L12 2Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12 6C13.933 6 15.5 7.567 15.5 9.5C15.5 11.433 13.933 13 12 13C10.067 13 8.5 11.433 8.5 9.5C8.5 7.567 10.067 6 12 6ZM6 20L6 16C6 15.4477 6.4477 15 7 15L17 15C17.5523 15 18 15.4477 18 16L18 20L6 20ZM4 6.2858L6.2858 4L9.1142 4L4 9.1142L4 6.2858ZM4 11.9358L4.9929 10.9429L6.4071 12.3571L4 14.7642L4 11.9358ZM20 11.4142L18.5571 12.8571L17.1429 11.4429L20 8.5858L20 11.4142ZM20 5.4142L18.2071 7.2071L16.7929 5.7929L18.5858 4L20 4L20 5.4142Z" fill="currentColor"/>
    </svg>
  )
}
