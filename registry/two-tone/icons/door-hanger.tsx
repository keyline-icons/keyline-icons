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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.1966 11.2804L17.6838 9.4513C17.7857 9.4173 17.8925 9.4 18 9.4C18.5523 9.4 19 9.8477 19 10.4L19 20C19 21.6569 17.6569 23 16 23L8 23C6.3431 23 5 21.6569 5 20L5 15.4811C5 14.4051 5.6885 13.4497 6.7095 13.1094Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 8C6 4.6863 8.6863 2 12 2C15.3137 2 18 4.6863 18 8L18 10.4M18 10.4L18 20C18 21.1046 17.1046 22 16 22L8 22C6.8954 22 6 21.1046 6 20L6 15.4811C6 14.8355 6.4131 14.2623 7.0257 14.0581L18 10.4ZM10 17.8L14 17.8"/>
    </svg>
  )
}
