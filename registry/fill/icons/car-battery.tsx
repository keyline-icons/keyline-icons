import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarBattery({ size = 24, ...props }: IconProps) {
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
      <path d="M12 7L19 7C21.2092 7 23 8.7908 23 11L23 17C23 19.2092 21.2092 21 19 21L5 21C2.7908 21 1 19.2092 1 17L1 11C1 8.7908 2.7908 7 5 7ZM9 15L10 15C10.5523 15 11 14.5523 11 14C11 13.4477 10.5523 13 10 13L9 13L9 12C9 11.4477 8.5523 11 8 11C7.4477 11 7 11.4477 7 12L7 13L6 13C5.4477 13 5 13.4477 5 14C5 14.5523 5.4477 15 6 15L7 15L7 16C7 16.5523 7.4477 17 8 17C8.5523 17 9 16.5523 9 16ZM14 13C13.4477 13 13 13.4477 13 14C13 14.5523 13.4477 15 14 15L18 15C18.5523 15 19 14.5523 19 14C19 13.4477 18.5523 13 18 13Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M6 8V5C6 4.4477 6.4477 4 7 4H9C9.5523 4 10 4.4477 10 5V8M14 8V5C14 4.4477 14.4477 4 15 4H17C17.5523 4 18 4.4477 18 5V8"/>
    </svg>
  )
}
