import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserQuestion({ size = 24, ...props }: IconProps) {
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
      <path d="M8 13L10 13C13.3137 13 16 15.6863 16 19L16 20C16 20.5523 15.5523 21 15 21L3 21C2.4477 21 2 20.5523 2 20L2 19C2 15.6863 4.6863 13 8 13ZM9 3C10.6569 3 12 4.3431 12 6C12 7.6569 10.6569 9 9 9C7.3431 9 6 7.6569 6 6C6 4.3431 7.3431 3 9 3ZM18.8 4.6C18.8 3.7164 19.5164 3 20.4 3C21.2836 3 22 3.7164 22 4.6C22 5.2459 21.6116 5.8285 21.0154 6.0769C20.6427 6.2322 20.4 6.5963 20.4 7"/>
      <path d="M21.4 11C21.4 11.5523 20.9523 12 20.4 12C19.8477 12 19.4 11.5523 19.4 11C19.4 10.4477 19.8477 10 20.4 10C20.9523 10 21.4 10.4477 21.4 11Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
