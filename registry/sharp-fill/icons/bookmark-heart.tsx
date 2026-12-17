import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookmarkHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M4 1L20 1C20.5523 1 21 1.4477 21 2L21 22C21 22.7247 20.2533 23.2057 19.5918 22.9129L12 19.5177L4.4082 22.9129C3.7467 23.2057 3 22.7247 3 22L3 2C3 1.4477 3.4477 1 4 1ZM8.6147 12.4922C9.04 12.9101 9.5172 13.3028 9.9832 13.6729C10.4638 14.0545 10.9154 14.3992 11.3612 14.7693C11.5407 14.9184 11.7667 15 12 15C12.2333 15 12.4593 14.9184 12.6388 14.7693C13.0846 14.3992 13.5362 14.0545 14.0168 13.6729C14.4828 13.3028 14.96 12.9101 15.3853 12.4922C16.2217 11.6703 17 10.6134 17 9.2361C17 8.3186 16.599 7.5012 15.9787 6.9233C15.3597 6.3465 14.5162 6 13.6 6C13.0162 6 12.4793 6.1436 12 6.3934C11.5207 6.1436 10.9838 6 10.4 6C9.4838 6 8.6403 6.3465 8.0213 6.9233C7.401 7.5012 7 8.3186 7 9.2361C7 10.6134 7.7783 11.6703 8.6147 12.4922Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
