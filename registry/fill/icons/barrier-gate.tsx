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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 14L8 21L2 21L2 5C2 3.3431 3.3431 2 5 2C6.6569 2 8 3.3431 8 5L8 7L20.5 7C21.8807 7 23 8.1193 23 9.5L23 11.5C23 12.8807 21.8807 14 20.5 14ZM10.032 12L12.268 12L13.768 9L11.532 9ZM15.032 12L17.268 12L18.768 9L16.532 9Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 21L8 21"/>
    </svg>
  )
}
