import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MotionPath({ size = 24, ...props }: IconProps) {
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
      <path d="M19.5 2C21.433 2 23 3.567 23 5.5C23 7.433 21.433 9 19.5 9C17.567 9 16 7.433 16 5.5C16 3.567 17.567 2 19.5 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19.5 3C20.8807 3 22 4.1193 22 5.5C22 6.8807 20.8807 8 19.5 8C18.1193 8 17 6.8807 17 5.5C17 4.1193 18.1193 3 19.5 3ZM18 7.5C16.3333 9.3333 12.4 14.2 12 21C11.8333 19 11.5 14.5 8 11L7.7071 10.7071"/>
      <path d="M5 7C5.5523 7 6 7.4477 6 8C6 8.5523 5.5523 9 5 9C4.4477 9 4 8.5523 4 8C4 7.4477 4.4477 7 5 7ZM2 4C2.5523 4 3 4.4477 3 5C3 5.5523 2.5523 6 2 6C1.4477 6 1 5.5523 1 5C1 4.4477 1.4477 4 2 4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
