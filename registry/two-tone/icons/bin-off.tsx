import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BinOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19 19C19 21.2091 17.2091 23 15 23L9 23C6.7909 23 5 21.2091 5 19L5 6L6 6ZM17.2929 13.0503L11.9497 7.7071C11.7622 7.5196 11.6568 7.2652 11.6568 7C11.6568 6.4477 12.1045 6 12.6568 6L20 6C20.5523 6 21 6.4477 21 7C21 7.5523 20.5523 8 20 8L19 8L19 12.3432C19 12.8955 18.5523 13.3432 18 13.3432C17.7348 13.3432 17.4804 13.2378 17.2929 13.0503ZM14 1C14.5523 1 15 1.4477 15 2C15 2.5523 14.5523 3 14 3L10 3C9.4477 3 9 2.5523 9 2C9 1.4477 9.4477 1 10 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 7L7 7M18 18L18 19C18 20.6569 16.6569 22 15 22L9 22C7.3432 22 6 20.6569 6 19L6 7L7 7M2 2L22 22"/>
    </svg>
  )
}
