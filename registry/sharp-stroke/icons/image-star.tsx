import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageStar({ size = 24, ...props }: IconProps) {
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
      <path d="M11.458 20L2 20L2 2L20 2L20 11.56M2 17L8 11L12.0121 15.0121M17.8154 14.5229C17.8466 14.4485 17.9194 14.4 18 14.4C18.0807 14.4 18.1534 14.4485 18.1846 14.5229L19.195 16.9424L21.8159 17.1516C21.9198 17.1599 22 17.2467 22 17.351C22 17.4095 21.9743 17.4651 21.9298 17.5031L19.9336 19.2061L20.5438 21.7534C20.5474 21.7686 20.5492 21.7843 20.5492 21.8C20.5492 21.9105 20.4597 22 20.3492 22C20.3126 22 20.2766 21.9899 20.2453 21.9709L18 20.6051L15.7547 21.9709C15.7234 21.9899 15.6874 22 15.6508 22C15.5403 22 15.4508 21.9105 15.4508 21.8C15.4508 21.7843 15.4526 21.7686 15.4563 21.7534L16.0665 19.2061L14.0702 17.5031C14.0257 17.4651 14 17.4095 14 17.351C14 17.2467 14.0802 17.1599 14.1841 17.1516L16.805 16.9424Z"/>
      <path d="M7 5C7.8284 5 8.5 5.6716 8.5 6.5C8.5 7.3284 7.8284 8 7 8C6.1716 8 5.5 7.3284 5.5 6.5C5.5 5.6716 6.1716 5 7 5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
