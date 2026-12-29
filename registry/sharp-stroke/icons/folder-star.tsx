import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FolderStar({ size = 24, ...props }: IconProps) {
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
      <path d="M11.45 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 11.482M16.8154 12.5229C16.8466 12.4485 16.9194 12.4 17 12.4C17.0807 12.4 17.1534 12.4485 17.1846 12.5229L18.195 14.9424L20.8159 15.1516C20.9198 15.1599 21 15.2467 21 15.351C21 15.4095 20.9743 15.4651 20.9298 15.5031L18.9336 17.2061L19.5438 19.7534C19.5474 19.7686 19.5492 19.7843 19.5492 19.8C19.5492 19.9105 19.4597 20 19.3492 20C19.3126 20 19.2766 19.9899 19.2453 19.9709L17 18.6051L14.7547 19.9709C14.7234 19.9899 14.6874 20 14.6508 20C14.5403 20 14.4508 19.9105 14.4508 19.8C14.4508 19.7843 14.4526 19.7686 14.4563 19.7534L15.0665 17.2061L13.0702 15.5031C13.0257 15.4651 13 15.4095 13 15.351C13 15.2467 13.0802 15.1599 13.1841 15.1516L15.805 14.9424Z"/>
    </svg>
  )
}
