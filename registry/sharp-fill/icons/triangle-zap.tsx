import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TriangleZap({ size = 24, ...props }: IconProps) {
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
      <path d="M11.1259 2.5144C11.5069 1.8285 12.4931 1.8285 12.8741 2.5144L22.8727 20.5144C23.243 21.1809 22.761 22 21.9986 22L2.0014 22C1.239 22 0.757 21.1809 1.1273 20.5144ZM13.2075 10.4645L11.4925 9.4355L9.0925 13.4355C8.9993 13.5909 8.95 13.7688 8.95 13.95C8.95 14.5023 9.3977 14.95 9.95 14.95L12.2838 14.95L10.7925 17.4355L12.5075 18.4645L14.9075 14.4645C15.0007 14.3091 15.05 14.1312 15.05 13.95C15.05 13.3977 14.6023 12.95 14.05 12.95L11.7162 12.95Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
