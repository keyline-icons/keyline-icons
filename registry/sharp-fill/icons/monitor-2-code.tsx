import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Code({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 2L22 2C22.5523 2 23 2.4477 23 3L23 17C23 17.5523 22.5523 18 22 18L2 18C1.4477 18 1 17.5523 1 17L1 3C1 2.4477 1.4477 2 2 2ZM11 7.9142L9.5858 6.5L6.7929 9.2929C6.4024 9.6834 6.4024 10.3166 6.7929 10.7071L9.5858 13.5L11 12.0858L8.9142 10ZM14.4142 6.5L13 7.9142L15.0858 10L13 12.0858L14.4142 13.5L17.2071 10.7071C17.5976 10.3166 17.5976 9.6834 17.2071 9.2929Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M12 17L12 21M7 21L17 21"/>
    </svg>
  )
}
