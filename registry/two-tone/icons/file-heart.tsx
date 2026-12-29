import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8L21 11C21 11.5523 20.5523 12 20 12L12 12C10.3431 12 9 13.3431 9 15L9 22C9 22.5523 8.5523 23 8 23C5.2386 23 3 20.7614 3 18L3 6C3 3.2386 5.2386 1 8 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20 11L20 8L14 2L8 2C5.7909 2 4 3.7909 4 6L4 18C4 20.2091 5.7909 22 8 22M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M16 22C14.175 20.4846 12 19.1806 12 17.2361C12 16.0011 13.0745 15 14.4 15C15 15 15.537 15.2123 16 15.5833C16.463 15.2123 17 15 17.6 15C18.9255 15 20 16.0011 20 17.2361C20 19.1806 17.825 20.4846 16 22Z"/>
    </svg>
  )
}
