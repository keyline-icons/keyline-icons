import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Devices({ size = 24, ...props }: IconProps) {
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
      <path d="M8 8L8 7L8 2L22 2L22 7L22 8M2 11L12 11L12 18L2 18L2 11ZM7 18L7 22M4 22L5 22L9 22L10 22M16 11L22 11L22 22L16 22L16 11Z"/>
      <path d="M16.5 6.5C16.5 7.3285 15.8285 8 15 8C14.1716 8 13.5 7.3285 13.5 6.5C13.5 5.6716 14.1716 5 15 5C15.8285 5 16.5 5.6716 16.5 6.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
