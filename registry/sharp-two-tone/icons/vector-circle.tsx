import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M5 2L7 2C7.5523 2 8 2.4477 8 3L8 7C8 7.5523 7.5523 8 7 8L3 8C2.4477 8 2 7.5523 2 7L2 3C2 2.4477 2.4477 2 3 2ZM19 2L21 2C21.5523 2 22 2.4477 22 3L22 7C22 7.5523 21.5523 8 21 8L17 8C16.4477 8 16 7.5523 16 7L16 3C16 2.4477 16.4477 2 17 2ZM19 16L21 16C21.5523 16 22 16.4477 22 17L22 21C22 21.5523 21.5523 22 21 22L17 22C16.4477 22 16 21.5523 16 21L16 17C16 16.4477 16.4477 16 17 16ZM5 16L7 16C7.5523 16 8 16.4477 8 17L8 21C8 21.5523 7.5523 22 7 22L3 22C2.4477 22 2 21.5523 2 21L2 17C2 16.4477 2.4477 16 3 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 3L7 3L7 7L3 7ZM17 3L21 3L21 7L17 7ZM17 17L21 17L21 21L17 21ZM3 17L7 17L7 21L3 21ZM7.0007 3.3394C8.5197 2.4625 10.2437 2 12 2C13.7563 2 15.4803 2.4625 16.9993 3.3394M20.6606 7.0007C21.5375 8.5197 22 10.2437 22 12C22 13.7563 21.5375 15.4803 20.6606 16.9993M16.9993 20.6606C15.4803 21.5375 13.7563 22 12 22C10.2437 22 8.5197 21.5375 7.0007 20.6606M3.3394 16.9993C2.4625 15.4803 2 13.7563 2 12C2 10.2437 2.4625 8.5197 3.3394 7.0007"/>
    </svg>
  )
}
