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
      <path d="M3 5C3 2.7909 4.7909 1 7 1L17 1C19.2091 1 21 2.7909 21 5L21 20.9983C21 22.5807 19.2495 23.532 17.9185 22.6807L12.2704 19.6926C12.1057 19.5867 11.8943 19.5867 11.7296 19.6926L6.0815 22.6807C4.7505 23.532 3 22.5807 3 20.9983ZM8.6147 12.4922C9.04 12.9101 9.5172 13.3028 9.9832 13.6729C10.4638 14.0545 10.9154 14.3992 11.3612 14.7693C11.5407 14.9184 11.7667 15 12 15C12.2333 15 12.4593 14.9184 12.6388 14.7693C13.0846 14.3992 13.5362 14.0545 14.0168 13.6729C14.4828 13.3028 14.96 12.9101 15.3853 12.4922C16.2217 11.6703 17 10.6134 17 9.2361C17 8.3186 16.599 7.5012 15.9787 6.9233C15.3597 6.3465 14.5162 6 13.6 6C13.0162 6 12.4793 6.1436 12 6.3934C11.5207 6.1436 10.9838 6 10.4 6C9.4838 6 8.6403 6.3465 8.0213 6.9233C7.401 7.5012 7 8.3186 7 9.2361C7 10.6134 7.7783 11.6703 8.6147 12.4922Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
