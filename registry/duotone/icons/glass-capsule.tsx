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
      <path d="M5 3L13.5 3C15.7091 3 17.5 4.7909 17.5 7L17.5 13C17.5 15.2091 15.7091 17 13.5 17L5 17C2.7909 17 1 15.2091 1 13L1 7C1 4.7909 2.7909 3 5 3Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12.5 8L16.5 8C20.0899 8 23 10.9101 23 14.5C23 18.0899 20.0899 21 16.5 21L12.5 21C8.9101 21 6 18.0899 6 14.5C6 10.9101 8.9101 8 12.5 8ZM15.5 13C15.5 14.1046 14.6046 15 13.5 15L12.5 15C11.9477 15 11.5 15.4477 11.5 16C11.5 16.5523 11.9477 17 12.5 17L13.5 17C15.7091 17 17.5 15.2091 17.5 13C17.5 12.4477 17.0523 12 16.5 12C15.9477 12 15.5 12.4477 15.5 13Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
