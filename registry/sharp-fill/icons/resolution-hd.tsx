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
      <path d="M16 8.75C16.8284 8.75 17.5 9.4216 17.5 10.25L17.5 13.75C17.5 14.5784 16.8284 15.25 16 15.25L14.5 15.25L14.5 8.75L16 8.75ZM22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3L22 3ZM5 7.25L5 16.75L6.5 16.75L6.5 12.75L9.5 12.75L9.5 16.75L11 16.75L11 7.25L9.5 7.25L9.5 11.25L6.5 11.25L6.5 7.25L5 7.25ZM13.75 7.25C13.3358 7.25 13 7.5858 13 8L13 16C13 16.4142 13.3358 16.75 13.75 16.75L16 16.75C17.6568 16.75 19 15.4068 19 13.75L19 10.25C19 8.5932 17.6568 7.25 16 7.25L13.75 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
