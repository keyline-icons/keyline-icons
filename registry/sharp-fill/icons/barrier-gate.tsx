import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BarrierGate({ size = 24, ...props }: IconProps) {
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
      <path d="M8 14L8 21L2 21L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 7L22 7C22.5523 7 23 7.4477 23 8L23 13C23 13.5523 22.5523 14 22 14ZM10.032 12L12.268 12L13.768 9L11.532 9ZM15.032 12L17.268 12L18.768 9L16.532 9Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1 21L9 21"/>
    </svg>
  )
}
