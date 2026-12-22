import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FireHydrant({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4.0834L13 2C13 1.4477 12.5523 1 12 1C11.4477 1 11 1.4477 11 2L11 4.0834C9.7458 4.2948 8.6185 4.8963 7.7574 5.7574C6.8963 6.6185 6.2948 7.7458 6.0834 9L5 9C4.4477 9 4 9.4477 4 10C4 10.5523 4.4477 11 5 11L6 11L6 14.5L4 14.5L4 14C4 13.4477 3.5523 13 3 13C2.4477 13 2 13.4477 2 14L2 17C2 17.5523 2.4477 18 3 18C3.5523 18 4 17.5523 4 17L4 16.5L6 16.5L6 21L4 21C3.4477 21 3 21.4477 3 22C3 22.5523 3.4477 23 4 23L20 23C20.5523 23 21 22.5523 21 22C21 21.4477 20.5523 21 20 21L18 21L18 16.5L20 16.5L20 17C20 17.5523 20.4477 18 21 18C21.5523 18 22 17.5523 22 17L22 14C22 13.4477 21.5523 13 21 13C20.4477 13 20 13.4477 20 14L20 14.5L18 14.5L18 11L19 11C19.5523 11 20 10.5523 20 10C20 9.4477 19.5523 9 19 9L17.9166 9C17.7052 7.7458 17.1037 6.6185 16.2426 5.7574C15.3815 4.8963 14.2542 4.2948 13 4.0834ZM13.5 15.5C13.5 16.3285 12.8285 17 12 17C11.1716 17 10.5 16.3285 10.5 15.5C10.5 14.6716 11.1716 14 12 14C12.8285 14 13.5 14.6716 13.5 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
