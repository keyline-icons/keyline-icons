import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Blob({ size = 24, ...props }: IconProps) {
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
      <path d="M9.1317 2C11.9979 2 14.9138 2.0127 17.5936 3.0443C20.4311 4.1366 22.6535 6.629 21.8245 9.31C21.2089 11.3013 18.8351 12.4089 18.6513 14.5315C18.4941 16.3474 20.1575 17.9524 19.7091 19.753C18.9508 22.7974 14.8218 22.3339 11.2472 20.7973C8.6033 19.6607 5.6965 18.839 3.8431 16.6201C1.6803 14.0308 1.5485 10.3957 2.7853 7.2215C3.8907 4.3845 6.1637 2 9.1317 2Z"/>
    </svg>
  )
}
