import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DoorHanger({ size = 24, ...props }: IconProps) {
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
      <path d="M11.6838 11.4513L17.6838 9.4513C17.7857 9.4173 17.8925 9.4 18 9.4C18.5523 9.4 19 9.8477 19 10.4L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22L5 14.4C5 13.9696 5.2754 13.5874 5.6838 13.4513Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 9L6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10.4M18 10.4L18 22L6 22L6 14.4L18 10.4ZM9 17.8L15 17.8"/>
    </svg>
  )
}
