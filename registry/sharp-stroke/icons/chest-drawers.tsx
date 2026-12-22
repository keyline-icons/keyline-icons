import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ChestDrawers({ size = 24, ...props }: IconProps) {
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
      <path d="M1 2L23 2M4 2C3.5794 3.9788 3.2 5.9757 3.2 8C3.2 11.562 4.4284 15.0412 4.2 18.6C4.123 19.7998 3.8729 21.0024 3.2 22L2.9027 22.4408M20 2C20.4206 3.9788 20.8 5.9757 20.8 8C20.8 11.562 19.5716 15.0412 19.8 18.6C19.877 19.7998 20.1271 21.0024 20.8 22L21.0973 22.4408M3.3123 10L20.6877 10M4.1676 19L19.8324 19"/>
      <path d="M10 6C10 6.5523 9.5523 7 9 7C8.4477 7 8 6.5523 8 6C8 5.4477 8.4477 5 9 5C9.5523 5 10 5.4477 10 6ZM10 14C10 14.5523 9.5523 15 9 15C8.4477 15 8 14.5523 8 14C8 13.4477 8.4477 13 9 13C9.5523 13 10 13.4477 10 14ZM16 6C16 6.5523 15.5523 7 15 7C14.4477 7 14 6.5523 14 6C14 5.4477 14.4477 5 15 5C15.5523 5 16 5.4477 16 6ZM16 14C16 14.5523 15.5523 15 15 15C14.4477 15 14 14.5523 14 14C14 13.4477 14.4477 13 15 13C15.5523 13 16 13.4477 16 14Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
