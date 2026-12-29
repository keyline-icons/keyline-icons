import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ServerSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M4 1L16 1C17.6569 1 19 2.3431 19 4L19 8C19 9.6569 17.6569 11 16 11L4 11C2.3431 11 1 9.6569 1 8L1 4C1 2.3431 2.3431 1 4 1ZM4 13L12 13C12.5523 13 13 13.4477 13 14L13 22C13 22.5523 12.5523 23 12 23L4 23C2.3431 23 1 21.6569 1 20L1 16C1 14.3431 2.3431 13 4 13ZM7 6C7 5.4477 6.5523 5 6 5C5.4477 5 5 5.4477 5 6C5 6.5523 5.4477 7 6 7C6.5523 7 7 6.5523 7 6ZM11 6C11 5.4477 10.5523 5 10 5C9.4477 5 9 5.4477 9 6C9 6.5523 9.4477 7 10 7C10.5523 7 11 6.5523 11 6ZM7 18C7 17.4477 6.5523 17 6 17C5.4477 17 5 17.4477 5 18C5 18.5523 5.4477 19 6 19C6.5523 19 7 18.5523 7 18ZM11 18C11 17.4477 10.5523 17 10 17C9.4477 17 9 17.4477 9 18C9 18.5523 9.4477 19 10 19C10.5523 19 11 18.5523 11 18Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M21 18.5C21 19.8807 19.8807 21 18.5 21C17.1193 21 16 19.8807 16 18.5C16 17.1193 17.1193 16 18.5 16C19.8807 16 21 17.1193 21 18.5ZM20.5 20.5L22 22"/>
    </svg>
  )
}
