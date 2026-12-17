import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MicAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M6 5C6 2.7909 7.7909 1 10 1L10 1C12.2091 1 14 2.7909 14 5L14 11C14 13.2091 12.2091 15 10 15L10 15C7.7909 15 6 13.2091 6 11L6 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 5C7 3.3431 8.3431 2 10 2L10 2C11.6569 2 13 3.3431 13 5L13 11C13 12.6569 11.6569 14 10 14L10 14C8.3431 14 7 12.6569 7 11L7 5ZM17 11C17 14.866 13.866 18 10 18C6.134 18 3 14.866 3 11M10 18L10 22M6 22L14 22M21 2V4"/>
      <path d="M21 7C21.5523 7 22 7.4477 22 8C22 8.5523 21.5523 9 21 9C20.4477 9 20 8.5523 20 8C20 7.4477 20.4477 7 21 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
