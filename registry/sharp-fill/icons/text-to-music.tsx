import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextToMusic({ size = 24, ...props }: IconProps) {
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
      <path d="M11 4L22 4C22.5523 4 23 4.4477 23 5L23 22C23 22.5523 22.5523 23 22 23L5 23C4.4477 23 4 22.5523 4 22L4 12L11 12L11 4ZM14.4914 16.2L14.5 16.2L14.5 10.618L16.5 11.618L16.5 14L18.5 14L18.5 11C18.5 10.6212 18.286 10.275 17.9472 10.1056L13.9472 8.1056C13.8084 8.0361 13.6552 8 13.5 8C12.9477 8 12.5 8.4477 12.5 9L12.5 13.1714C12.1867 13.0604 11.8494 13 11.498 13C9.8411 13 8.498 14.3431 8.498 16C8.498 17.6569 9.8411 19 11.498 19C13.0877 19 14.3885 17.7636 14.4914 16.2Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 5L2 2L8 2L8 5M5 2L5 10M2.5 9L7.5 9"/>
    </svg>
  )
}
