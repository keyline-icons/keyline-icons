import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquarePassword({ size = 24, ...props }: IconProps) {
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
      <path d="M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3ZM13 11.732L14.6177 12.666L15.6177 10.934L14 10L15.6177 9.066L14.6177 7.334L13 8.268L13 6L11 6L11 8.268L9.3823 7.334L8.3823 9.066L10 10L8.3823 10.934L9.3823 12.666L11 11.732L11 14L13 14L13 11.732ZM6 16L6 18L18 18L18 16L6 16Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
