import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseKey({ size = 24, ...props }: IconProps) {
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
      <path d="M1.6141 11.0785L12 2.9963L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M12 15C12 16.1046 11.1046 17 10 17C8.8954 17 8 16.1046 8 15C8 13.8954 8.8954 13 10 13C11.1046 13 12 13.8954 12 15ZM11.4142 13.5858L15.3979 9.6021M14.2429 10.7571L16.0965 12.6107"/>
    </svg>
  )
}
