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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 10L10.33 10L13 7.33L13 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14.9914 16.2C14.8885 17.7636 13.5877 19 11.998 19C10.3411 19 8.998 17.6569 8.998 16C8.998 14.3431 10.3411 13 11.998 13C12.3494 13 12.6867 13.0604 13 13.1714L13 9C13 8.4477 13.4477 8 14 8C14.2164 8 14.4269 8.0702 14.6 8.2L18 10.75L16.8 12.35L15 11L15 16.2L14.9914 16.2Z" fill="currentColor" stroke="none"/>
      <path d="M2 2.5L2 6.5M6 1L6 8M10 2.5L10 6.5"/>
    </svg>
  )
}
