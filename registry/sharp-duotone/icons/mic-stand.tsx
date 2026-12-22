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
      <path d="M3.703 11.6262C5.0005 12.4371 6.5637 12.6942 8.0435 12.3526L10.2 13.4714L10.2 15.4L11.8 15.4L11.8 14.3014L19.3665 18.2269C19.8293 18.4669 20.3988 18.3112 20.6751 17.8691L22.8481 14.3914C23.1243 13.9493 23.0146 13.3691 22.5959 13.0585L12.3526 5.4566C12.011 3.9768 11.0946 2.6846 9.797 1.8738C8.4555 1.0355 6.8888 0.8167 5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4781 9.4758 2.3615 10.788 3.703 11.6262Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M3.8745 11.7293C4.4756 12.0765 5.1286 12.3084 5.8007 12.4209L11.4307 3.4108C11.035 2.8561 10.5403 2.3708 9.9648 1.9827ZM12 21L12 14.4052L10 13.3676L10 21L5 21L5 23L17 23L17 21Z" fill="currentColor"/>
    </svg>
  )
}
