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
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4781 9.4758 2.3615 10.788 3.7029 11.6262C5.0005 12.4371 6.5635 12.6944 8.0435 12.3526L18.6973 17.8797C19.2717 18.1776 19.9221 18.2321 20.5078 18.072C21.0935 17.9119 21.6257 17.534 21.9687 16.9853L22.6209 15.9415C22.9637 15.3928 23.07 14.7488 22.9571 14.1522C22.8443 13.5555 22.5102 12.9948 21.9905 12.6092L12.3527 5.4567C12.0111 3.9767 11.0947 2.6845 9.797 1.8738C8.4555 1.0355 6.8888 0.8167 5.4565 1.1474Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2.7218 4.2329C4.1119 2.0082 7.0424 1.3316 9.2671 2.7218C10.3859 3.4208 11.161 4.5519 11.4123 5.8412C11.4361 5.9636 11.5049 6.0727 11.605 6.1471L21.3946 13.4122C22.0226 13.8782 22.1871 14.7485 21.7728 15.4116L21.1206 16.4554C20.7062 17.1185 19.8519 17.3521 19.1578 16.992L8.3364 11.378C8.2257 11.3205 8.0975 11.3065 7.977 11.3388C6.708 11.6782 5.3516 11.4773 4.2329 10.7782C2.0082 9.3881 1.3316 6.4576 2.7218 4.2329ZM5.3322 11.2835L10.2031 3.4883M11 12.7598L11 22M6 22L16 22"/>
    </svg>
  )
}
