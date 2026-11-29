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
      <path d="M3 3L7 3L7 7L3 7ZM17 3L21 3L21 7L17 7ZM17 17L21 17L21 21L17 21ZM3 17L7 17L7 21L3 21ZM7.0007 3.3394C8.5197 2.4625 10.2437 2 12 2C13.7563 2 15.4803 2.4625 16.9993 3.3394M20.6606 7.0007C21.5375 8.5197 22 10.2437 22 12C22 13.7563 21.5375 15.4803 20.6606 16.9993M16.9993 20.6606C15.4803 21.5375 13.7563 22 12 22C10.2437 22 8.5197 21.5375 7.0007 20.6606M3.3394 16.9993C2.4625 15.4803 2 13.7563 2 12C2 10.2437 2.4625 8.5197 3.3394 7.0007" fill="none"/>
    </svg>
  )
}
