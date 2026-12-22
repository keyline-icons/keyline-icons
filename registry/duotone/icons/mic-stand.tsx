import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MicStand({ size = 24, ...props }: IconProps) {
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
      <path d="M5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4781 9.4758 2.3615 10.788 3.7029 11.6262C5.0005 12.4371 6.5635 12.6944 8.0435 12.3526L10.2 13.4714L10.2 15.4L11.8 15.4L11.8 14.3014L18.6973 17.8797C19.2717 18.1776 19.9221 18.2321 20.5078 18.072C21.0935 17.9119 21.6257 17.534 21.9687 16.9853L22.6209 15.9415C22.9637 15.3928 23.07 14.7488 22.9571 14.1522C22.8443 13.5555 22.5102 12.9948 21.9905 12.6092L12.3527 5.4567C12.0111 3.9767 11.0947 2.6845 9.797 1.8738C8.4555 1.0355 6.8888 0.8167 5.4565 1.1474Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M11.4308 3.4106C11.0351 2.856 10.5404 2.3707 9.9648 1.9827L3.8745 11.7293C4.4756 12.0765 5.1286 12.3085 5.8006 12.421ZM12 21L12 14.4052L10 13.3676L10 21L6 21C5.4477 21 5 21.4477 5 22C5 22.5523 5.4477 23 6 23L16 23C16.5523 23 17 22.5523 17 22C17 21.4477 16.5523 21 16 21Z" fill="currentColor"/>
    </svg>
  )
}
