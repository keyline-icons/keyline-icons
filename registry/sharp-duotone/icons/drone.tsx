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
      <path d="M8 4.5C8 6.433 6.433 8 4.5 8C2.567 8 1 6.433 1 4.5C1 2.567 2.567 1 4.5 1C6.433 1 8 2.567 8 4.5ZM23 4.5C23 6.433 21.433 8 19.5 8C17.567 8 16 6.433 16 4.5C16 2.567 17.567 1 19.5 1C21.433 1 23 2.567 23 4.5ZM23 19.5C23 21.433 21.433 23 19.5 23C17.567 23 16 21.433 16 19.5C16 17.567 17.567 16 19.5 16C21.433 16 23 17.567 23 19.5ZM8 19.5C8 21.433 6.433 23 4.5 23C2.567 23 1 21.433 1 19.5C1 17.567 2.567 16 4.5 16C6.433 16 8 17.567 8 19.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4.5 4.5L9.4985 9.4985M19.5 4.5L14.5015 9.4985M19.5 19.5L14.5015 14.5015M4.5 19.5L9.4985 14.5015"/>
      <path d="M8.5 8C8.5 7.4477 8.9477 7 9.5 7L14.5 7C15.0523 7 15.5 7.4477 15.5 8L15.5 16C15.5 16.5523 15.0523 17 14.5 17L9.5 17C8.9477 17 8.5 16.5523 8.5 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
