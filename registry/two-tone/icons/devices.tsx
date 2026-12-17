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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4 10L10 10C11.6569 10 13 11.3431 13 13L13 16C13 17.6569 11.6569 19 10 19L4 19C2.3431 19 1 17.6569 1 16L1 13C1 11.3431 2.3431 10 4 10ZM18 10L20 10C21.6569 10 23 11.3431 23 13L23 20C23 21.6569 21.6569 23 20 23L18 23C16.3431 23 15 21.6569 15 20L15 13C15 11.3431 16.3431 10 18 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 7L8 4C8 2.8954 8.8954 2 10 2L20 2C21.1046 2 22 2.8954 22 4L22 7.3431M4 11L10 11C11.1046 11 12 11.8954 12 13L12 16C12 17.1046 11.1046 18 10 18L4 18C2.8954 18 2 17.1046 2 16L2 13C2 11.8954 2.8954 11 4 11ZM7 18L7 22M5 22L9 22M18 11L20 11C21.1046 11 22 11.8954 22 13L22 20C22 21.1046 21.1046 22 20 22L18 22C16.8954 22 16 21.1046 16 20L16 13C16 11.8954 16.8954 11 18 11Z"/>
      <path d="M16.5 6.5C16.5 7.3285 15.8285 8 15 8C14.1716 8 13.5 7.3285 13.5 6.5C13.5 5.6716 14.1716 5 15 5C15.8285 5 16.5 5.6716 16.5 6.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
