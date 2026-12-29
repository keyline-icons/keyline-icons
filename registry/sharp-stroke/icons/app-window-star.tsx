import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AppWindowStar({ size = 24, ...props }: IconProps) {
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
      <path d="M11.45 21L3 21L3 3L21 3L21 12.482M16.8154 13.5229C16.8466 13.4485 16.9194 13.4 17 13.4C17.0807 13.4 17.1534 13.4485 17.1846 13.5229L18.195 15.9424L20.8159 16.1516C20.9198 16.1599 21 16.2467 21 16.351C21 16.4095 20.9743 16.4651 20.9298 16.5031L18.9336 18.2061L19.5438 20.7534C19.5474 20.7686 19.5492 20.7843 19.5492 20.8C19.5492 20.9105 19.4597 21 19.3492 21C19.3126 21 19.2766 20.9899 19.2453 20.9709L17 19.6051L14.7547 20.9709C14.7234 20.9899 14.6874 21 14.6508 21C14.5403 21 14.4508 20.9105 14.4508 20.8C14.4508 20.7843 14.4526 20.7686 14.4563 20.7534L15.0665 18.2061L13.0702 16.5031C13.0257 16.4651 13 16.4095 13 16.351C13 16.2467 13.0802 16.1599 13.1841 16.1516L15.805 15.9424Z"/>
      <path d="M8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
