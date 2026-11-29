import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Files({ size = 24, ...props }: IconProps) {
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
      <path d="M7 14.5L7 19C7 21.2092 8.7908 23 11 23L18 23C20.2092 23 22 21.2092 22 19L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L11 6C8.7908 6 7 7.7908 7 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.2361 3C14.6669 2.3637 13.8537 2 13 2H6C4.3431 2 3 3.3431 3 5V14C3 14.8537 3.3637 15.6669 4 16.2361M15 7H11C9.3431 7 8 8.3431 8 10V19C8 20.6569 9.3431 22 11 22H18C19.6569 22 21 20.6569 21 19V13L15 7ZM15 7V10C15 11.6569 16.3431 13 18 13H21"/>
    </svg>
  )
}
