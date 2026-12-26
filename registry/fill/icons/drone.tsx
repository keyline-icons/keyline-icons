import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Drone({ size = 24, ...props }: IconProps) {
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
      <path d="M8.5 9.5C8.5 7.567 10.067 6 12 6C13.933 6 15.5 7.567 15.5 9.5L15.5 14.5C15.5 16.433 13.933 18 12 18C10.067 18 8.5 16.433 8.5 14.5Z" fill="currentColor" stroke="none"/>
      <path d="M7 4.5C7 5.8807 5.8807 7 4.5 7C3.1193 7 2 5.8807 2 4.5C2 3.1193 3.1193 2 4.5 2C5.8807 2 7 3.1193 7 4.5ZM22 4.5C22 5.8807 20.8807 7 19.5 7C18.1193 7 17 5.8807 17 4.5C17 3.1193 18.1193 2 19.5 2C20.8807 2 22 3.1193 22 4.5ZM22 19.5C22 20.8807 20.8807 22 19.5 22C18.1193 22 17 20.8807 17 19.5C17 18.1193 18.1193 17 19.5 17C20.8807 17 22 18.1193 22 19.5ZM7 19.5C7 20.8807 5.8807 22 4.5 22C3.1193 22 2 20.8807 2 19.5C2 18.1193 3.1193 17 4.5 17C5.8807 17 7 18.1193 7 19.5ZM6.2678 6.2678L9.4985 9.4985M17.7322 6.2678L14.5015 9.4985M17.7322 17.7322L14.5015 14.5015M6.2678 17.7322L9.4985 14.5015"/>
    </svg>
  )
}
