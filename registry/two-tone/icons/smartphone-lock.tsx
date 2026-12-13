import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneLock({ size = 24, ...props }: IconProps) {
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
      <path d="M11 18C11 16.8954 11.8954 16 13 16L18 16C19.1046 16 20 16.8954 20 18L20 21C20 22.1046 19.1046 23 18 23L13 23C11.8954 23 11 22.1046 11 21L11 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M19 10L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 19.8234 6.2332 21.416 7.9985 21.8726M10.5 6L13.5 6M12 18C12 17.4477 12.4477 17 13 17L18 17C18.5523 17 19 17.4477 19 18L19 21C19 21.5523 18.5523 22 18 22L13 22C12.4477 22 12 21.5523 12 21L12 18ZM13.5 17L13.5 15C13.5 13.8954 14.3954 13 15.5 13C16.6046 13 17.5 13.8954 17.5 15L17.5 17"/>
    </svg>
  )
}
