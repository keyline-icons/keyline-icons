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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.8284 20.8284C20.1046 21.5523 19.1046 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 5C2 4.1716 2.3358 3.4216 2.8787 2.8787L20.8284 20.8284ZM4.2929 4.2929C4.1119 4.4739 4 4.7239 4 5C4 5.5523 4.4477 6 5 6L6 6L4.2929 4.2929ZM15 2C17.2091 2 19 3.7909 19 6L19 6.127C20.7661 6.583 22 8.176 22 10L22 15.3431C22 15.7476 21.7564 16.1122 21.3827 16.267C21.009 16.4218 20.5789 16.3363 20.2929 16.0503L7.9497 3.7071C7.6637 3.4211 7.5782 2.991 7.733 2.6173C7.8878 2.2436 8.2524 2 8.6569 2L15 2ZM17 6C17 4.8954 16.1046 4 15 4L8.6569 4C8.3916 4 8.1373 3.8946 7.9497 3.7071L11.9497 7.7071C11.6637 7.4211 11.5782 6.991 11.733 6.6173C11.8878 6.2436 12.2524 6 12.6569 6L17 6Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}
