import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AudioToMusic({ size = 24, ...props }: IconProps) {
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
      <path d="M13 5C13 4.4477 13.4477 4 14 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 11C4 10.4477 4.4477 10 5 10L8.6 10C11.0301 10 13 8.0301 13 5.6L13 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14.9592 16.4835C14.728 17.9105 13.4903 19 11.998 19C10.3411 19 8.998 17.6569 8.998 16C8.998 14.3431 10.3411 13 11.998 13C12.3494 13 12.6867 13.0604 13 13.1714L13 9C13 8.4477 13.4477 8 14 8C14.2164 8 14.4269 8.0702 14.6 8.2L17.6 10.45C17.8518 10.6389 18 10.9352 18 11.25C18 11.8023 17.5523 12.25 17 12.25C16.7836 12.25 16.5731 12.1798 16.4 12.05L15 11L15 16.2C15 16.2985 14.9858 16.3936 14.9592 16.4835Z" fill="currentColor" stroke="none"/>
      <path d="M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5"/>
    </svg>
  )
}
