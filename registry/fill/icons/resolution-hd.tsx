import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ResolutionHd({ size = 24, ...props }: IconProps) {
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
      <path d="M16 8.75C16.8284 8.75 17.5 9.4216 17.5 10.25L17.5 13.75C17.5 14.5784 16.8284 15.25 16 15.25L14.5 15.25L14.5 8.75L16 8.75ZM19 3C21.2091 3 23 4.7909 23 7L23 17C23 19.2091 21.2091 21 19 21L5 21C2.7909 21 1 19.2091 1 17L1 7C1 4.7909 2.7909 3 5 3L19 3ZM10.25 7.25C9.8358 7.25 9.5 7.5858 9.5 8L9.5 11.25L6.5 11.25L6.5 8C6.5 7.5858 6.1642 7.25 5.75 7.25C5.3358 7.25 5 7.5858 5 8L5 16C5 16.4142 5.3358 16.75 5.75 16.75C6.1642 16.75 6.5 16.4142 6.5 16L6.5 12.75L9.5 12.75L9.5 16C9.5 16.4142 9.8358 16.75 10.25 16.75C10.6642 16.75 11 16.4142 11 16L11 8C11 7.5858 10.6642 7.25 10.25 7.25ZM13.75 7.25C13.3358 7.25 13 7.5858 13 8L13 16C13 16.4142 13.3358 16.75 13.75 16.75L16 16.75C17.6568 16.75 19 15.4068 19 13.75L19 10.25C19 8.5932 17.6568 7.25 16 7.25L13.75 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
