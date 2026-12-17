import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserVoiceOff({ size = 24, ...props }: IconProps) {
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
      <path d="M16.5018 16.5018C16.822 17.2859 17 18.1306 17 19L17 21C17 21.5523 16.5523 22 16 22L2 22C1.4477 22 1 21.5523 1 21L1 19C1 15.2721 4.2721 12 8 12L10 12C10.8694 12 11.7141 12.178 12.4982 12.4982ZM6.9063 2.6636C7.5307 2.2488 8.2562 2 9 2C11.0711 2 13 3.9289 13 6C13 6.7438 12.7512 7.4693 12.3364 8.0937Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 13L10 13C13.3137 13 16 15.6863 16 19L16 21L2 21L2 19C2 15.6863 4.6863 13 8 13ZM1.7071 1.7071L22.2929 22.2929"/>
      <path d="M17.2496 2.3333L17.4853 3C17.8259 3.9635 18 4.978 18 6C18 7.022 17.8259 8.0365 17.4853 9L17.2496 9.6667M21.4667 2.2308L21.6491 3C21.8822 3.983 22 4.9898 22 6C22 8.282 21.3993 10.5238 20.2583 12.5L19.9697 13" strokeOpacity="0.4"/>
    </svg>
  )
}
