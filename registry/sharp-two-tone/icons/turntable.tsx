import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Turntable({ size = 24, ...props }: IconProps) {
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
      <path d="M22 2L2 2C1.4477 2 1 2.4477 1 3L1 21C1 21.5523 1.4477 22 2 22L22 22C22.5523 22 23 21.5523 23 21L23 3C23 2.4477 22.5523 2 22 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 3L22 3L22 21L2 21ZM14 13C14 15.2092 12.2092 17 10 17C7.7908 17 6 15.2092 6 13C6 10.7908 7.7908 9 10 9C12.2092 9 14 10.7908 14 13ZM17.5 7.5L16.9 11.4L13.9611 12.4433"/>
      <path d="M11 13C11 13.5523 10.5523 14 10 14C9.4477 14 9 13.5523 9 13C9 12.4477 9.4477 12 10 12C10.5523 12 11 12.4477 11 13ZM19 7.5C19 8.3285 18.3285 9 17.5 9C16.6716 9 16 8.3285 16 7.5C16 6.6716 16.6716 6 17.5 6C18.3285 6 19 6.6716 19 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
