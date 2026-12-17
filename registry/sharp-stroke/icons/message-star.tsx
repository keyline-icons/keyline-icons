import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageStar({ size = 24, ...props }: IconProps) {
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
      <path d="M9.5808 18.7624L5 21L4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624ZM11.8154 7.1229C11.8466 7.0485 11.9194 7 12 7C12.0807 7 12.1534 7.0485 12.1846 7.1229L13.195 9.5424L15.8159 9.7516C15.9198 9.7599 16 9.8467 16 9.951C16 10.0095 15.9743 10.0651 15.9298 10.1031L13.9336 11.8061L14.5438 14.3534C14.5474 14.3686 14.5492 14.3843 14.5492 14.4C14.5492 14.5105 14.4597 14.6 14.3492 14.6C14.3126 14.6 14.2766 14.5899 14.2453 14.5709L12 13.2051L9.7547 14.5709C9.7234 14.5899 9.6874 14.6 9.6508 14.6C9.5403 14.6 9.4508 14.5105 9.4508 14.4C9.4508 14.3843 9.4526 14.3686 9.4563 14.3534L10.0665 11.8061L8.0702 10.1031C8.0257 10.0651 8 10.0095 8 9.951C8 9.8467 8.0802 9.7599 8.1841 9.7516L10.805 9.5424L11.8154 7.1229Z" fill="none"/>
    </svg>
  )
}
