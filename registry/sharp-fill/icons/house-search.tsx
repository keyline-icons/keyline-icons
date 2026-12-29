import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9998 21.5522 20.5521 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5522 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891ZM13.1651 16.5793L14.5858 18L16 16.5858L14.5793 15.1651C14.8476 14.6699 15 14.1028 15 13.5C15 11.567 13.433 10 11.5 10C9.567 10 8 11.567 8 13.5C8 15.433 9.567 17 11.5 17C12.1028 17 12.6699 16.8476 13.1651 16.5793ZM13 13.5C13 14.3284 12.3284 15 11.5 15C10.6716 15 10 14.3284 10 13.5C10 12.6716 10.6716 12 11.5 12C12.3284 12 13 12.6716 13 13.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
