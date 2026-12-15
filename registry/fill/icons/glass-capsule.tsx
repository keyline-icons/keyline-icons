import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GlassCapsule({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15.7361 6L12.5 6C7.8056 6 4 9.8056 4 14.5C4 14.7279 4.0092 14.9557 4.0275 15.1828C4.0296 15.2095 4.0307 15.2363 4.0307 15.2632C4.0307 15.8154 3.583 16.2632 3.0307 16.2632C2.7894 16.2632 2.5563 16.1759 2.3743 16.0175C1.5012 15.2579 1 14.1573 1 13L1 7C1 4.7909 2.7909 3 5 3L13.5 3C14.6382 3 15.7226 3.4849 16.4814 4.3333C16.6454 4.5167 16.7361 4.754 16.7361 5C16.7361 5.5523 16.2884 6 15.7361 6ZM12.5 8L16.5 8C20.0899 8 23 10.9101 23 14.5C23 18.0899 20.0899 21 16.5 21L12.5 21C8.9101 21 6 18.0899 6 14.5C6 10.9101 8.9101 8 12.5 8ZM15.5 13C15.5 14.1046 14.6046 15 13.5 15L12.5 15C11.9477 15 11.5 15.4477 11.5 16C11.5 16.5523 11.9477 17 12.5 17L13.5 17C15.7091 17 17.5 15.2091 17.5 13C17.5 12.4477 17.0523 12 16.5 12C15.9477 12 15.5 12.4477 15.5 13Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
