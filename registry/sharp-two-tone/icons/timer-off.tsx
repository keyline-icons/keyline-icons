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
      <path d="M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM19.0319 8.3823C20.2635 9.922 21 11.875 21 14C21 15.0046 20.8354 15.9708 20.5317 16.8731L9.1269 5.4683C9.7256 5.2668 10.3525 5.1265 11 5.0549L11 3L8 3L8 1L16 1L16 3L13 3L13 5.0549C14.7359 5.2468 16.3229 5.9324 17.6177 6.9681L18.5858 6L20 7.4142Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18.5683 18.5683C17.1229 20.6426 14.72 22 12 22C7.5817 22 4 18.4183 4 14C4 11.28 5.3574 8.8771 7.4317 7.4317M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
