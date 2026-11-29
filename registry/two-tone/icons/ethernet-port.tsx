import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EthernetPort({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L20 2C21.6569 2 23 3.3431 23 5L23 11C23 12.6569 21.6569 14 20 14L19 14L19 16C19 17.1046 18.1046 18 17 18L16 18L16 20C16 21.1046 15.1046 22 14 22L10 22C8.8954 22 8 21.1046 8 20L8 18L7 18C5.8954 18 5 17.1046 5 16L5 14L4 14C2.3431 14 1 12.6569 1 11L1 5C1 3.3431 2.3431 2 4 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 3L20 3C21.1046 3 22 3.8954 22 5L22 11C22 12.1046 21.1046 13 20 13L19 13C18.4477 13 18 13.4477 18 14L18 16C18 16.5523 17.5523 17 17 17L16 17C15.4477 17 15 17.4477 15 18L15 20C15 20.5523 14.5523 21 14 21L10 21C9.4477 21 9 20.5523 9 20L9 18C9 17.4477 8.5523 17 8 17L7 17C6.4477 17 6 16.5523 6 16L6 14C6 13.4477 5.5523 13 5 13L4 13C2.8954 13 2 12.1046 2 11L2 5C2 3.8954 2.8954 3 4 3ZM6 3L6 7M10 3L10 7M14 3L14 7M18 3L18 7"/>
    </svg>
  )
}
