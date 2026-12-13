import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M9 12C9.5523 12 10 12.4477 10 13L10 21C10 21.5523 9.5523 22 9 22L3 22C1.8954 22 1 21.1046 1 20L1 19C1 15.134 4.134 12 8 12L9 12ZM9 2C11.2091 2 13 3.7909 13 6C13 8.2091 11.2091 10 9 10C6.7909 10 5 8.2091 5 6C5 3.7909 6.7909 2 9 2Z" fill="currentColor"/>
      <path d="M17.5 11C20.5376 11 23 13.4624 23 16.5C23 19.5376 20.5376 22 17.5 22C14.4624 22 12 19.5376 12 16.5C12 13.4624 14.4624 11 17.5 11ZM17.5 14.5C16.3954 14.5 15.5 15.3954 15.5 16.5C15.5 17.6046 16.3954 18.5 17.5 18.5C18.6046 18.5 19.5 17.6046 19.5 16.5C19.5 15.3954 18.6046 14.5 17.5 14.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
