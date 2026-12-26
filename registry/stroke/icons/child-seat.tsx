import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ChildSeat({ size = 24, ...props }: IconProps) {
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
      <path d="M4 14C2.8954 14 2 14.8954 2 16L2 19C2 20.6569 3.3431 22 5 22L19 22C20.6569 22 22 20.6569 22 19L22 16C22 14.8954 21.1046 14 20 14C18.8954 14 18 14.8954 18 16L18 16.5C18 16.7761 17.7761 17 17.5 17L6.5 17C6.2239 17 6 16.7761 6 16.5L6 16C6 14.8954 5.1046 14 4 14M8.6 6.2L12 11.5L15.4 6.2M12 11.5L12 17M5 14.268L5 12.8C5 11.1909 3.4 10.0091 3.4 8.4L3.4 6C3.4 3.7909 5.1909 2 7.4 2L16.6 2C18.8091 2 20.6 3.7909 20.6 6L20.6 8.4C20.6 10.0091 19 11.1909 19 12.8L19 14.268"/>
      <path d="M13.5 11.5C13.5 12.3285 12.8285 13 12 13C11.1715 13 10.5 12.3285 10.5 11.5C10.5 10.6715 11.1715 10 12 10C12.8285 10 13.5 10.6715 13.5 11.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
