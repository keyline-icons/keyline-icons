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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.703 11.6262C5.0005 12.4371 6.5637 12.6942 8.0435 12.3526L19.3665 18.2269C19.8293 18.4669 20.3988 18.3112 20.6751 17.8691L22.8481 14.3914C23.1243 13.9493 23.0146 13.3691 22.5959 13.0585L12.3526 5.4566C12.011 3.9768 11.0946 2.6846 9.797 1.8738C8.4555 1.0355 6.8888 0.8167 5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4781 9.4758 2.3615 10.788 3.703 11.6262Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8.1593 11.2861C6.8389 11.6963 5.4054 11.5109 4.2329 10.7782C2.0082 9.3881 1.3316 6.4576 2.7218 4.2329C4.1119 2.0082 7.0424 1.3316 9.2671 2.7218C10.4396 3.4545 11.2347 4.6617 11.4448 6.0282L22 13.8615L19.827 17.3392ZM5.3322 11.2835L10.2031 3.4883M11 12.7598L11 22M5 22L17 22"/>
    </svg>
  )
}
