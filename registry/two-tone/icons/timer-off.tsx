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
      <path d="M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM19.0319 8.3823C20.2635 9.922 21 11.875 21 14C21 14.1265 20.9974 14.2523 20.9922 14.3775C20.9701 14.9133 20.5293 15.3363 19.9931 15.3363C19.7279 15.3363 19.4735 15.2309 19.286 15.0434L10.9566 6.714C10.7691 6.5265 10.6637 6.2721 10.6637 6.0069C10.6637 5.7101 10.7933 5.4424 11 5.2589L11 3L9 3C8.4477 3 8 2.5523 8 2C8 1.4477 8.4477 1 9 1L12 1L15 1C15.5523 1 16 1.4477 16 2C16 2.5523 15.5523 3 15 3L13 3L13 5.0549C14.7359 5.2468 16.3229 5.9324 17.6177 6.9681L18.2929 6.2929C18.6834 5.9024 19.3166 5.9024 19.7071 6.2929C20.0976 6.6834 20.0976 7.3166 19.7071 7.7071Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18.5683 18.5683C17.1229 20.6426 14.72 22 12 22C7.5817 22 4 18.4183 4 14C4 11.28 5.3574 8.8771 7.4317 7.4317M2 2L22 22"/>
    </svg>
  )
}
