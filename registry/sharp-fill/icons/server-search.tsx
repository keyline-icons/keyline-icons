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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 1L18 1C18.5523 1 19 1.4477 19 2L19 10C19 10.5523 18.5523 11 18 11L2 11C1.4477 11 1 10.5523 1 10L1 2C1 1.4477 1.4477 1 2 1ZM2 13L13 13L13 23L2 23C1.4477 23 1 22.5523 1 22L1 14C1 13.4477 1.4477 13 2 13ZM7 6C7 5.4477 6.5523 5 6 5C5.4477 5 5 5.4477 5 6C5 6.5523 5.4477 7 6 7C6.5523 7 7 6.5523 7 6ZM11 6C11 5.4477 10.5523 5 10 5C9.4477 5 9 5.4477 9 6C9 6.5523 9.4477 7 10 7C10.5523 7 11 6.5523 11 6ZM7 18C7 17.4477 6.5523 17 6 17C5.4477 17 5 17.4477 5 18C5 18.5523 5.4477 19 6 19C6.5523 19 7 18.5523 7 18ZM11 18C11 17.4477 10.5523 17 10 17C9.4477 17 9 17.4477 9 18C9 18.5523 9.4477 19 10 19C10.5523 19 11 18.5523 11 18Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M21 18.5C21 19.8807 19.8807 21 18.5 21C17.1193 21 16 19.8807 16 18.5C16 17.1193 17.1193 16 18.5 16C19.8807 16 21 17.1193 21 18.5ZM20.2678 20.2678L22.2929 22.2929"/>
    </svg>
  )
}
