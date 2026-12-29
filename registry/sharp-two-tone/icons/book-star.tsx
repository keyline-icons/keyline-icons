import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookStar({ size = 24, ...props }: IconProps) {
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
      <path d="M3 1L19 1C19.5523 1 20 1.4477 20 2L20 10C20 10.5523 19.5523 11 19 11L10 11L10 22C10 22.5523 9.5523 23 9 23L3 23C2.4477 23 2 22.5523 2 22L2 2C2 1.4477 2.4477 1 3 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 11L19 2L3 2L3 22M10 22L3 22L3 18L10 18M7 6L7 14M16.8154 14.5229C16.8466 14.4485 16.9194 14.4 17 14.4C17.0807 14.4 17.1534 14.4485 17.1846 14.5229L18.195 16.9424L20.8159 17.1516C20.9198 17.1599 21 17.2467 21 17.351C21 17.4095 20.9743 17.4651 20.9298 17.5031L18.9336 19.2061L19.5438 21.7534C19.5474 21.7686 19.5492 21.7843 19.5492 21.8C19.5492 21.9105 19.4597 22 19.3492 22C19.3126 22 19.2766 21.9899 19.2453 21.9709L17 20.6051L14.7547 21.9709C14.7234 21.9899 14.6874 22 14.6508 22C14.5403 22 14.4508 21.9105 14.4508 21.8C14.4508 21.7843 14.4526 21.7686 14.4563 21.7534L15.0665 19.2061L13.0702 17.5031C13.0257 17.4651 13 17.4095 13 17.351C13 17.2467 13.0802 17.1599 13.1841 17.1516L15.805 16.9424Z"/>
    </svg>
  )
}
