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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9 2C11.071 2 13 3.929 13 6C13 8.071 11.071 10 9 10C6.929 10 5 8.071 5 6C5 3.929 6.929 2 9 2ZM8 12H10C13.728 12 17 15.272 17 19V21C17 21.552 16.552 22 16 22H2C1.448 22 1 21.552 1 21V19C1 15.272 4.272 12 8 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M18.8 5.6L18.8 4.6C18.8 3.7164 19.5164 3 20.4 3C21.2836 3 22 3.7164 22 4.6C22 5.2459 21.6116 5.8285 21.0154 6.0769C20.6427 6.2322 20.4 6.5963 20.4 7L20.4 8"/>
      <path d="M21.4 11C21.4 11.5523 20.9523 12 20.4 12C19.8477 12 19.4 11.5523 19.4 11C19.4 10.4477 19.8477 10 20.4 10C20.9523 10 21.4 10.4477 21.4 11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
