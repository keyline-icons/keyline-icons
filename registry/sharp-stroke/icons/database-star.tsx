import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseStar({ size = 24, ...props }: IconProps) {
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
      <path d="M19 4C19 5.1046 15.4184 6 11 6C6.5816 6 3 5.1046 3 4C3 2.8954 6.5816 2 11 2C15.4184 2 19 2.8954 19 4ZM3 4L3 20C3 21.0171 6.037 21.8569 9.9678 21.9835M19 11L19 4M3 12C3 13.0171 6.037 13.8569 9.9678 13.9835M16.8154 14.5229C16.8466 14.4485 16.9194 14.4 17 14.4C17.0807 14.4 17.1534 14.4485 17.1846 14.5229L18.195 16.9424L20.8159 17.1516C20.9198 17.1599 21 17.2467 21 17.351C21 17.4095 20.9743 17.4651 20.9298 17.5031L18.9336 19.2061L19.5438 21.7534C19.5474 21.7686 19.5492 21.7843 19.5492 21.8C19.5492 21.9105 19.4597 22 19.3492 22C19.3126 22 19.2766 21.9899 19.2453 21.9709L17 20.6051L14.7547 21.9709C14.7234 21.9899 14.6874 22 14.6508 22C14.5403 22 14.4508 21.9105 14.4508 21.8C14.4508 21.7843 14.4526 21.7686 14.4563 21.7534L15.0665 19.2061L13.0702 17.5031C13.0257 17.4651 13 17.4095 13 17.351C13 17.2467 13.0802 17.1599 13.1841 17.1516L15.805 16.9424Z"/>
    </svg>
  )
}
