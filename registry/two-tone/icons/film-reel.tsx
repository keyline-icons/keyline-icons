import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmReel({ size = 24, ...props }: IconProps) {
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
      <path d="M21 12C21 6.4772 16.5228 2 11 2C5.4772 2 1 6.4772 1 12C1 17.5228 5.4772 22 11 22C16.5228 22 21 17.5228 21 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 12C20 16.9706 15.9706 21 11 21C6.0294 21 2 16.9706 2 12C2 7.0294 6.0294 3 11 3C15.9706 3 20 7.0294 20 12ZM11 21L22 21"/>
      <path d="M12.5 7.5C12.5 8.3284 11.8284 9 11 9C10.1716 9 9.5 8.3284 9.5 7.5C9.5 6.6716 10.1716 6 11 6C11.8284 6 12.5 6.6716 12.5 7.5ZM17 12C17 12.8284 16.3284 13.5 15.5 13.5C14.6716 13.5 14 12.8284 14 12C14 11.1716 14.6716 10.5 15.5 10.5C16.3284 10.5 17 11.1716 17 12ZM12.5 16.5C12.5 17.3284 11.8284 18 11 18C10.1716 18 9.5 17.3284 9.5 16.5C9.5 15.6716 10.1716 15 11 15C11.8284 15 12.5 15.6716 12.5 16.5ZM8 12C8 12.8284 7.3284 13.5 6.5 13.5C5.6716 13.5 5 12.8284 5 12C5 11.1716 5.6716 10.5 6.5 10.5C7.3284 10.5 8 11.1716 8 12ZM12 12C12 12.5523 11.5523 13 11 13C10.4477 13 10 12.5523 10 12C10 11.4477 10.4477 11 11 11C11.5523 11 12 11.4477 12 12Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
