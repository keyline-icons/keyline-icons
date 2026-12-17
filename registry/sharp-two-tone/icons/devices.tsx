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
      <path d="M2 10L12 10C12.5523 10 13 10.4477 13 11L13 18C13 18.5523 12.5523 19 12 19L2 19C1.4477 19 1 18.5523 1 18L1 11C1 10.4477 1.4477 10 2 10ZM16 10L22 10C22.5523 10 23 10.4477 23 11L23 22C23 22.5523 22.5523 23 22 23L16 23C15.4477 23 15 22.5523 15 22L15 11C15 10.4477 15.4477 10 16 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 8L8 7L8 2L22 2L22 7L22 8M2 11L12 11L12 18L2 18L2 11ZM7 18L7 22M4 22L5 22L9 22L10 22M16 11L22 11L22 22L16 22L16 11Z"/>
      <path d="M16.5 6.5C16.5 7.3285 15.8285 8 15 8C14.1716 8 13.5 7.3285 13.5 6.5C13.5 5.6716 14.1716 5 15 5C15.8285 5 16.5 5.6716 16.5 6.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
