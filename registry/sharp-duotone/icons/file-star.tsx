import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileStar({ size = 24, ...props }: IconProps) {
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
      <path d="M14 1C14.2652 1 14.5195 1.1055 14.707 1.293L20.707 7.293C20.8945 7.4805 21 7.7348 21 8L21 10C21 10.5523 20.5523 11 20 11L9 11L9 22C9 22.5523 8.5523 23 8 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M15.8154 14.5229C15.8466 14.4485 15.9194 14.4 16 14.4C16.0807 14.4 16.1534 14.4485 16.1846 14.5229L17.195 16.9424L19.8159 17.1516C19.9198 17.1599 20 17.2467 20 17.351C20 17.4095 19.9743 17.4651 19.9298 17.5031L17.9336 19.2061L18.5438 21.7534C18.5474 21.7686 18.5492 21.7843 18.5492 21.8C18.5492 21.9105 18.4597 22 18.3492 22C18.3126 22 18.2766 21.9899 18.2453 21.9709L16 20.6051L13.7547 21.9709C13.7234 21.9899 13.6874 22 13.6508 22C13.5403 22 13.4508 21.9105 13.4508 21.8C13.4508 21.7843 13.4526 21.7686 13.4563 21.7534L14.0665 19.2061L12.0702 17.5031C12.0257 17.4651 12 17.4095 12 17.351C12 17.2467 12.0802 17.1599 12.1841 17.1516L14.805 16.9424Z"/>
    </svg>
  )
}
