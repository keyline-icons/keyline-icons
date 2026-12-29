import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseStar({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9999 21.5523 20.5522 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5523 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.6141 11.0785L12 2.9963L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M11.8154 9.5229C11.8466 9.4485 11.9194 9.4 12 9.4C12.0807 9.4 12.1534 9.4485 12.1846 9.5229L13.195 11.9424L15.8159 12.1516C15.9198 12.1599 16 12.2467 16 12.351C16 12.4095 15.9743 12.4651 15.9298 12.5031L13.9336 14.2061L14.5438 16.7534C14.5474 16.7686 14.5492 16.7843 14.5492 16.8C14.5492 16.9105 14.4597 17 14.3492 17C14.3126 17 14.2766 16.9899 14.2453 16.9709L12 15.6051L9.7547 16.9709C9.7234 16.9899 9.6874 17 9.6508 17C9.5403 17 9.4508 16.9105 9.4508 16.8C9.4508 16.7843 9.4526 16.7686 9.4563 16.7534L10.0665 14.2061L8.0702 12.5031C8.0257 12.4651 8 12.4095 8 12.351C8 12.2467 8.0802 12.1599 8.1841 12.1516L10.805 11.9424Z"/>
    </svg>
  )
}
