import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function StoreX({ size = 24, ...props }: IconProps) {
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
      <path d="M4 22C3.4477 22 3 21.5523 3 21L3 10.6623C1.7786 10.0829 1 8.8519 1 7.5L1 6C1 5.7661 1.082 5.5395 1.2318 5.3598L3.7318 2.3598C3.9218 2.1318 4.2032 2 4.5 2L19.5 2C19.7968 2 20.0782 2.1318 20.2682 2.3598L22.7682 5.3598C22.918 5.5395 23 5.7661 23 6L23 7.5C23 8.8519 22.2214 10.0829 21 10.6623L21 12L13 12L13 14L8 14L8 20L13 20L13 21C13 21.5523 12.5523 22 12 22L4 22ZM3 7.5C3 8.3284 3.6716 9 4.5 9C5.3284 9 6 8.3284 6 7.5L6 6L8 6L8 7.5C8 8.3284 8.6716 9 9.5 9C10.3284 9 11 8.3284 11 7.5L11 6L13 6L13 7.5C13 8.3284 13.6716 9 14.5 9C15.3284 9 16 8.3284 16 7.5L16 6L18 6L18 7.5C18 8.3284 18.6716 9 19.5 9C20.3284 9 21 8.3284 21 7.5L21 6.362L19.0316 4L4.9684 4L3 6.362Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M15.7071 14.7071L22.2929 21.2929M22.2929 14.7071L15.7071 21.2929"/>
    </svg>
  )
}
