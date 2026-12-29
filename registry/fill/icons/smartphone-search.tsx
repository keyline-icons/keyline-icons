import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SmartphoneSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M8 2C6.3431 2 5 3.3432 5 5L5 19C5 20.6569 6.3431 22 8 22L10 22L10 16C10 14.3431 11.3432 13 13 13L19 13L19 5C19 3.3432 17.6568 2 16 2ZM13.5 5C14.0523 5 14.5 5.4477 14.5 6C14.5 6.5523 14.0523 7 13.5 7L10.5 7C9.9477 7 9.5 6.5523 9.5 6C9.5 5.4477 9.9477 5 10.5 5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 12L19 6C19 3.7909 17.2091 2 15 2L9 2C6.7909 2 5 3.7909 5 6L5 18C5 20.2091 6.7909 22 9 22M18 18.5C18 19.8807 16.8807 21 15.5 21C14.1193 21 13 19.8807 13 18.5C13 17.1193 14.1193 16 15.5 16C16.8807 16 18 17.1193 18 18.5ZM17.5 20.5L19 22"/>
    </svg>
  )
}
