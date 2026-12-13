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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11 5C11 4.4477 11.4477 4 12 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 13C4 12.4477 4.4477 12 5 12L10 12C10.5523 12 11 11.5523 11 11L11 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14.4592 16.4835C14.228 17.9105 12.9903 19 11.498 19C9.8411 19 8.498 17.6569 8.498 16C8.498 14.3431 9.8411 13 11.498 13C11.8494 13 12.1867 13.0604 12.5 13.1714L12.5 9C12.5 8.4477 12.9477 8 13.5 8C13.6552 8 13.8084 8.0361 13.9472 8.1056L17.9472 10.1056C18.286 10.275 18.5 10.6212 18.5 11L18.5 13C18.5 13.5523 18.0523 14 17.5 14C16.9477 14 16.5 13.5523 16.5 13L16.5 11.618L14.5 10.618L14.5 16.2C14.5 16.2985 14.4858 16.3936 14.4592 16.4835Z" fill="currentColor" stroke="none"/>
      <path d="M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9"/>
    </svg>
  )
}
