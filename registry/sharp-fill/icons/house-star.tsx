import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseStar({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9998 21.5522 20.5521 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5522 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891ZM15.8955 11.1548L13.8827 10.9941L13.1068 9.1362C12.9203 8.6914 12.4848 8.4 12 8.4C11.5156 8.4 11.0798 8.6911 10.8926 9.1375L10.1173 10.9941L8.1045 11.1548C7.481 11.2046 7 11.7251 7 12.351C7 12.7029 7.1544 13.0361 7.4212 13.2639L8.9512 14.5691L8.4838 16.5204C8.461 16.6154 8.4508 16.7095 8.4508 16.8C8.4508 17.4628 8.988 18 9.6508 18C9.871 18 10.0864 17.9394 10.2744 17.8253L12 16.7756L13.7264 17.8257C13.9136 17.9394 14.129 18 14.3492 18C15.012 18 15.5492 17.4628 15.5492 16.8C15.5492 16.7083 15.5387 16.6152 15.5169 16.5229L15.0489 14.5691L16.5792 13.2636C16.8456 13.0361 17 12.7029 17 12.351C17 11.7251 16.519 11.2046 15.8955 11.1548Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
