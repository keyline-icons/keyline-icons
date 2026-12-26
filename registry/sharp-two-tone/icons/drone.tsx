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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 4.5C8 6.433 6.433 8 4.5 8C2.567 8 1 6.433 1 4.5C1 2.567 2.567 1 4.5 1C6.433 1 8 2.567 8 4.5ZM23 4.5C23 6.433 21.433 8 19.5 8C17.567 8 16 6.433 16 4.5C16 2.567 17.567 1 19.5 1C21.433 1 23 2.567 23 4.5ZM23 19.5C23 21.433 21.433 23 19.5 23C17.567 23 16 21.433 16 19.5C16 17.567 17.567 16 19.5 16C21.433 16 23 17.567 23 19.5ZM8 19.5C8 21.433 6.433 23 4.5 23C2.567 23 1 21.433 1 19.5C1 17.567 2.567 16 4.5 16C6.433 16 8 17.567 8 19.5ZM8.5 8C8.5 7.4477 8.9477 7 9.5 7L14.5 7C15.0523 7 15.5 7.4477 15.5 8L15.5 16C15.5 16.5523 15.0523 17 14.5 17L9.5 17C8.9477 17 8.5 16.5523 8.5 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 4.5C7 5.8807 5.8807 7 4.5 7C3.1193 7 2 5.8807 2 4.5C2 3.1193 3.1193 2 4.5 2C5.8807 2 7 3.1193 7 4.5ZM22 4.5C22 5.8807 20.8807 7 19.5 7C18.1193 7 17 5.8807 17 4.5C17 3.1193 18.1193 2 19.5 2C20.8807 2 22 3.1193 22 4.5ZM22 19.5C22 20.8807 20.8807 22 19.5 22C18.1193 22 17 20.8807 17 19.5C17 18.1193 18.1193 17 19.5 17C20.8807 17 22 18.1193 22 19.5ZM7 19.5C7 20.8807 5.8807 22 4.5 22C3.1193 22 2 20.8807 2 19.5C2 18.1193 3.1193 17 4.5 17C5.8807 17 7 18.1193 7 19.5ZM6.2678 6.2678L9.4985 9.4985M17.7322 6.2678L14.5015 9.4985M17.7322 17.7322L14.5015 14.5015M6.2678 17.7322L9.4985 14.5015M9.5 8L14.5 8L14.5 16L9.5 16Z"/>
    </svg>
  )
}
