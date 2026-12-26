import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageSquareSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M6 2L18 2C20.2091 2 22 3.7909 22 6L22 14C22 16.2091 20.2091 18 18 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 6C2 3.7909 3.7909 2 6 2ZM13.1651 12.5793L14.2887 13.7029C14.47 13.8863 14.7217 14 15 14C15.5523 14 16 13.5523 16 13C16 12.7217 15.8863 12.47 15.7029 12.2887L14.5793 11.1651C14.8476 10.6699 15 10.1028 15 9.5C15 7.567 13.433 6 11.5 6C9.567 6 8 7.567 8 9.5C8 11.433 9.567 13 11.5 13C12.1028 13 12.6699 12.8476 13.1651 12.5793ZM13 9.5C13 10.3284 12.3284 11 11.5 11C10.6716 11 10 10.3284 10 9.5C10 8.6716 10.6716 8 11.5 8C12.3284 8 13 8.6716 13 9.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
