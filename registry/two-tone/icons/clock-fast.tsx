import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClockFast({ size = 24, ...props }: IconProps) {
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
      <path d="M5.4 3.2C7.304 1.772 9.6199 1 12 1C18.0751 1 23 5.9249 23 12C23 18.0751 18.0751 23 12 23C9.6199 23 7.304 22.228 5.4 20.8C5.1482 20.6111 5 20.3147 5 20C5 19.4477 5.4477 19 6 19C6.2164 19 6.4269 19.0702 6.6 19.2C4.3337 17.5003 3 14.8328 3 12C3 9.1672 4.3337 6.4997 6.6 4.8C6.4269 4.9298 6.2164 5 6 5C5.4477 5 5 4.5523 5 4C5 3.6853 5.1482 3.3889 5.4 3.2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 4C10.1255 0.9058 15.9275 1.4563 19.3975 5.2712C22.8675 9.086 22.8675 14.914 19.3975 18.7288C15.9275 22.5437 10.1255 23.0942 6 20M3 8L6 8M2 12L7 12M3 16L6 16M12 6L12 12L17 12"/>
    </svg>
  )
}
