import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseKey({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9998 21.5522 20.5521 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5522 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891ZM14.2429 12.1713L15.3894 13.3178L16.8036 11.9036L15.6571 10.7571L16.105 10.3092L14.6908 8.895L11.2934 12.2924C10.9018 12.1049 10.4632 12 10 12C8.3431 12 7 13.3431 7 15C7 16.6569 8.3431 18 10 18C11.6569 18 13 16.6569 13 15C13 14.5368 12.8951 14.0982 12.7076 13.7066Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
      <path d="M11 15C11 15.5523 10.5523 16 10 16C9.4477 16 9 15.5523 9 15C9 14.4477 9.4477 14 10 14C10.5523 14 11 14.4477 11 15Z" fill="currentColor"/>
    </svg>
  )
}
