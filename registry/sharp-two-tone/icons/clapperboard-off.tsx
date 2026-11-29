import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClapperboardOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21.7071 21.7071C21.5261 21.8881 21.2761 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 8L8 8ZM7.6569 4L7.6569 2.0001L8.6569 2.0001L21 2.0001C21.5523 2.0001 22 2.4478 22 3.0001L22 15.3432L22 16.3432L22 18.3431L20.0001 16.3432L10.6569 7L14.8229 7L16.0229 4.0001L8.6569 4.0001ZM16.9771 7L20 7L20 4.0001L18.1771 4.0001Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M21 21L3 21L3 3M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
