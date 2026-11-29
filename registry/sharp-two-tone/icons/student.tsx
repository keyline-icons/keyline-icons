import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Student({ size = 24, ...props }: IconProps) {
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
      <path d="M8.1687 6.8504L3.7017 5.4545C3.2842 5.324 3 4.9374 3 4.5C3 4.0626 3.2842 3.676 3.7017 3.5455L7.7017 2.2955L11.7017 1.0455C11.7983 1.0153 11.8988 1 12 1C12.1012 1 12.2017 1.0153 12.2983 1.0455L20.2983 3.5455C20.7158 3.676 21 4.0626 21 4.5C21 4.9374 20.7158 5.324 20.2983 5.4545L15.8313 6.8505C15.9425 7.2211 16 7.6082 16 8C16 9.1043 15.5512 10.1057 14.8284 10.8284C14.1057 11.5512 13.1043 12 12 12C9.7908 12 8 10.2092 8 8C8 7.6082 8.0575 7.2211 8.1687 6.8504ZM12 23L5 23C4.4477 23 4 22.5523 4 22L4 21C4 17.134 7.134 14 11 14L13 14C16.866 14 20 17.134 20 21L20 22C20 22.5523 19.5523 23 19 23Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 4.5L12 2L20 4.5L12 7ZM14.4299 6.2406C14.8005 6.7524 15 7.3681 15 8C15 9.6569 13.6569 11 12 11C10.3431 11 9 9.6569 9 8C9 7.3681 9.1995 6.7524 9.5701 6.2406M11 15L13 15C16.3137 15 19 17.6863 19 21L19 22L5 22L5 21C5 17.6863 7.6863 15 11 15ZM4 4.5L4 11.5"/>
    </svg>
  )
}
