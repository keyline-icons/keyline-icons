import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageExtend({ size = 24, ...props }: IconProps) {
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
      <path d="M3 6C3 4.3431 4.3431 3 6 3M10.5 3L13.5 3M18 3C19.6569 3 21 4.3431 21 6M21 10.5L21 13.5M21 18C21 19.6569 19.6569 21 18 21M13.5 21L10.5 21M6 21C4.3431 21 3 19.6569 3 18M3 13.5L3 10.5" strokeOpacity="0.4"/>
      <path d="M15.9734 15.2301C15.8695 15.6715 15.4731 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 14.125L10.39 12.0338C10.7456 11.7226 11.2705 11.7028 11.6485 11.9864L15.9734 15.2301Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 6L15 6C16.6569 6 18 7.3431 18 9L18 15C18 16.6569 16.6569 18 15 18L9 18C7.3431 18 6 16.6569 6 15L6 9C6 7.3431 7.3431 6 9 6L12 6ZM15.9734 15.2301L11.6485 11.9864C11.2705 11.7028 10.7456 11.7226 10.39 12.0338L8 14.125L8 15C8 15.5523 8.4477 16 9 16L15 16C15.4731 16 15.8695 15.6715 15.9734 15.2301Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
