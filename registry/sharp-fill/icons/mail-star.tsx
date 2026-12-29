import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailStar({ size = 24, ...props }: IconProps) {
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
      <path d="M5 2L19 2C20.6569 2 22 3.3431 22 5L12.7071 9C12.2846 9.2817 11.7154 9.2817 11.2929 9L2 5C2 3.3431 3.3432 2 5 2Z" fill="currentColor" stroke="none"/>
      <path d="M11 18L2 18L2 2L22 2L22 11M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5M17.8154 14.5229C17.8466 14.4485 17.9194 14.4 18 14.4C18.0807 14.4 18.1534 14.4485 18.1846 14.5229L19.195 16.9424L21.8159 17.1516C21.9198 17.1599 22 17.2467 22 17.351C22 17.4095 21.9743 17.4651 21.9298 17.5031L19.9336 19.2061L20.5438 21.7534C20.5474 21.7686 20.5492 21.7843 20.5492 21.8C20.5492 21.9105 20.4597 22 20.3492 22C20.3126 22 20.2766 21.9899 20.2453 21.9709L18 20.6051L15.7547 21.9709C15.7234 21.9899 15.6874 22 15.6508 22C15.5403 22 15.4508 21.9105 15.4508 21.8C15.4508 21.7843 15.4526 21.7686 15.4563 21.7534L16.0665 19.2061L14.0702 17.5031C14.0257 17.4651 14 17.4095 14 17.351C14 17.2467 14.0802 17.1599 14.1841 17.1516L16.805 16.9424Z"/>
    </svg>
  )
}
