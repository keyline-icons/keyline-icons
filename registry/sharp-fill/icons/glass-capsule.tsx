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
      <path d="M17.5 6.059C17.1681 6.0197 16.8342 6 16.5 6L12.5 6C7.8056 6 4 9.8056 4 14.5C4 15.3474 4.1267 16.1901 4.376 17L2 17C1.4477 17 1 16.5523 1 16L1 4C1 3.4477 1.4477 3 2 3L16.5 3C17.0523 3 17.5 3.4477 17.5 4ZM12.5 8L16.5 8C20.0899 8 23 10.9101 23 14.5C23 18.0899 20.0899 21 16.5 21L12.5 21C8.9101 21 6 18.0899 6 14.5C6 10.9101 8.9101 8 12.5 8ZM15.5 12.2087L15.5 15L12.5 15L12.5 17L16.5 17C17.0523 17 17.5 16.5523 17.5 16L17.5 12.2087Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
