import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LampStreet({ size = 24, ...props }: IconProps) {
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
      <path d="M21.4684 10L16.7682 4.3598C16.5782 4.1318 16.2968 4 16 4C15.7032 4 15.4218 4.1318 15.2318 4.3598L10.5316 10L9 10L9 12L23 12L23 10Z" fill="currentColor" stroke="none"/>
      <path d="M5 22L5 7.4C5 4.4177 7.4177 2 10.4 2C13.1075 2 16 2.6668 16 5M1 22L9 22M11.6 11L13 18L19 18L20.4 11M16 18L16 21.4"/>
    </svg>
  )
}
