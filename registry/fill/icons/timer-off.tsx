import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TimerOff({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM19.286 15.0434L10.9566 6.714C10.7691 6.5265 10.6637 6.2721 10.6637 6.0069C10.6637 5.4707 11.0867 5.0299 11.6225 5.0078C11.7477 5.0026 11.8735 5 12 5C16.9706 5 21 9.0294 21 14C21 14.1265 20.9974 14.2523 20.9922 14.3775C20.9701 14.9133 20.5293 15.3363 19.9931 15.3363C19.7279 15.3363 19.4735 15.2309 19.286 15.0434Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M9 2L15 2M12 2L12 6M17.6569 8.3431L19 7M2 2L22 22"/>
    </svg>
  )
}
