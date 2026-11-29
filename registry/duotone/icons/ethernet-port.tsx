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
      <path d="M12 2L20 2C21.6569 2 23 3.3431 23 5L23 11C23 12.6569 21.6569 14 20 14L19 14L19 16C19 17.1046 18.1046 18 17 18L16 18L16 20C16 21.1046 15.1046 22 14 22L10 22C8.8954 22 8 21.1046 8 20L8 18L7 18C5.8954 18 5 17.1046 5 16L5 14L4 14C2.3431 14 1 12.6569 1 11L1 5C1 3.3431 2.3431 2 4 2Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M7 4L7 7C7 7.5523 6.5523 8 6 8C5.4477 8 5 7.5523 5 7L5 4ZM11 4L11 7C11 7.5523 10.5523 8 10 8C9.4477 8 9 7.5523 9 7L9 4ZM15 4L15 7C15 7.5523 14.5523 8 14 8C13.4477 8 13 7.5523 13 7L13 4ZM19 4L19 7C19 7.5523 18.5523 8 18 8C17.4477 8 17 7.5523 17 7L17 4Z" fill="currentColor"/>
    </svg>
  )
}
