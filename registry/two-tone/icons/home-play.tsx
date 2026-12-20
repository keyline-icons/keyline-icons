import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HomePlay({ size = 24, ...props }: IconProps) {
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
      <path d="M10.0605 2.71C11.1795 1.76 12.8205 1.76 13.9395 2.71L21.0005 8.69C21.5976 9.26 22 10.1 22 10.93V19C21.9999 20.66 20.6568 22 19 22H5C3.3432 22 2.0001 20.66 2 19V10.93C2 10.05 2.3877 9.21 3.0605 8.64L10.0605 2.71Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.2928 3.47L20.2928 9.4C20.7414 9.78 21 10.34 21 10.93V19C21 20.1 20.1046 21 19 21H5C3.8954 21 3 20.1 3 19V10.93C3 10.34 3.2586 9.78 3.7072 9.4L10.7072 3.47C11.4532 2.84 12.5468 2.84 13.2928 3.47ZM9.5 10.9C9.5 10.19 10.2327 9.76 10.7976 10.14L15.3007 13.12C15.5664 13.29 15.5664 13.7 15.3007 13.88L10.7976 16.86C10.2327 17.24 9.5 16.81 9.5 16.1V10.9Z"/>
    </svg>
  )
}
