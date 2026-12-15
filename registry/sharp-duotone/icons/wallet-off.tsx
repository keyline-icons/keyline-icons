import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WalletOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21.7071 21.7071C21.5262 21.8881 21.2762 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 5C2 4.1716 2.3358 3.4216 2.8787 2.8787L21.7071 21.7071ZM4.2929 4.2929C4.1119 4.4739 4 4.7239 4 5C4 5.5523 4.4477 6 5 6L6 6L4.2929 4.2929ZM5.6569 2L18 2C18.5523 2 19 2.4477 19 3L19 6L21 6C21.5523 6 22 6.4477 22 7L22 18.3431L5.6569 2ZM9.6569 6L17 6L17 4L7.6569 4L9.6569 6Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
