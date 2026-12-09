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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM9.1269 5.4683C10.0292 5.1646 10.9954 5 12 5C16.9706 5 21 9.0294 21 14C21 15.0046 20.8354 15.9708 20.5317 16.8731Z" fill="currentColor" stroke="none"/>
      <path d="M8 2L16 2M12 2L12 6M17.6569 8.3431L19.2929 6.7071M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
