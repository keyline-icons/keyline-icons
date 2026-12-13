import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VideoUser({ size = 24, ...props }: IconProps) {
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
      <path d="M10 20L5 20C3.3431 20 2 18.6569 2 17L2 7C2 5.3431 3.3431 4 5 4L19 4C20.6569 4 22 5.3431 22 7L22 7" strokeOpacity="0.4"/>
      <path d="M6.3477 8.24C6.8679 7.93 7.5628 7.9 8.1445 8.29L11.8965 10.85C12.7005 11.39 12.7003 12.61 11.8965 13.15L8.1445 15.71C7.5994 16.08 6.9024 16.05 6.3955 15.79C5.919 15.5 5.5407 14.89 5.502 14.29L5.5 9.77C5.5004 9.12 5.8361 8.55 6.3477 8.24Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 9C19.6569 9 21 10.3431 21 12C21 13.6569 19.6569 15 18 15C16.3431 15 15 13.6569 15 12C15 10.3431 16.3431 9 18 9ZM13 20C13 18.3431 14.3431 17 16 17L20 17C21.6569 17 23 18.3431 23 20C23 20.5523 22.5523 21 22 21L14 21C13.4477 21 13 20.5523 13 20Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
