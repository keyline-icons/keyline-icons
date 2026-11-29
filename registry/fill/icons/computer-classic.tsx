import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ComputerClassic({ size = 24, ...props }: IconProps) {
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
      <path d="M7 1H17C19.2092 1 21 2.7908 21 5V15C21 17.2092 19.2092 19 17 19H7C4.7908 19 3 17.2092 3 15V5C3 2.7908 4.7908 1 7 1ZM9 5C7.8954 5 7 5.8954 7 7V9C7 10.1046 7.8954 11 9 11H15C16.1046 11 17 10.1046 17 9V7C17 5.8954 16.1046 5 15 5ZM9 14C9 13.4477 8.5523 13 8 13C7.4477 13 7 13.4477 7 14C7 14.5523 7.4477 15 8 15C8.5523 15 9 14.5523 9 14ZM12 13C11.4477 13 11 13.4477 11 14C11 14.5523 11.4477 15 12 15H16C16.5523 15 17 14.5523 17 14C17 13.4477 16.5523 13 16 13Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M7 22H17"/>
    </svg>
  )
}
