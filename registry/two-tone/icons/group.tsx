import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Group({ size = 24, ...props }: IconProps) {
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
      <path d="M15 17L19 17C21.2091 17 23 15.2091 23 13L23 5C23 2.7909 21.2091 1 19 1L11 1C8.7909 1 7 2.7909 7 5L7 13C7 15.2091 8.7909 17 11 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.8284 20C15.4046 21.1985 14.2714 22 13 22H5C3.3431 22 2 20.6569 2 19V11C2 9.7286 2.8015 8.5954 4 8.1716M11 16H19C20.6568 16 22 14.6568 22 13V5C22 3.3432 20.6568 2 19 2H11C9.3432 2 8 3.3432 8 5V13C8 14.6568 9.3432 16 11 16Z"/>
      <path d="M14 11.5C14 12.3285 13.3285 13 12.5 13C11.6715 13 11 12.3285 11 11.5C11 10.6715 11.6715 10 12.5 10C13.3285 10 14 10.6715 14 11.5ZM19 6.5C19 7.3285 18.3285 8 17.5 8C16.6715 8 16 7.3285 16 6.5C16 5.6715 16.6715 5 17.5 5C18.3285 5 19 5.6715 19 6.5ZM19 11.5C19 12.3285 18.3285 13 17.5 13C16.6715 13 16 12.3285 16 11.5C16 10.6715 16.6715 10 17.5 10C18.3285 10 19 10.6715 19 11.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
