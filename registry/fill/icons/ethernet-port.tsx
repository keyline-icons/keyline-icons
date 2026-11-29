import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EthernetPort({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2L20 2C21.6569 2 23 3.3431 23 5L23 11C23 12.6569 21.6569 14 20 14L19 14L19 16C19 17.1046 18.1046 18 17 18L16 18L16 20C16 21.1046 15.1046 22 14 22L10 22C8.8954 22 8 21.1046 8 20L8 18L7 18C5.8954 18 5 17.1046 5 16L5 14L4 14C2.3431 14 1 12.6569 1 11L1 5C1 3.3431 2.3431 2 4 2ZM7 4L5 4L5 7C5 7.5523 5.4477 8 6 8C6.5523 8 7 7.5523 7 7ZM11 4L9 4L9 7C9 7.5523 9.4477 8 10 8C10.5523 8 11 7.5523 11 7ZM15 4L13 4L13 7C13 7.5523 13.4477 8 14 8C14.5523 8 15 7.5523 15 7ZM19 4L17 4L17 7C17 7.5523 17.4477 8 18 8C18.5523 8 19 7.5523 19 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
