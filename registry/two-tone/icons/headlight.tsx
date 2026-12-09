import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Headlight({ size = 24, ...props }: IconProps) {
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
      <path d="M20.364 5.636C21.9916 7.2636 23 9.515 23 12C23 16.9706 18.9706 21 14 21C12.3431 21 11 19.6569 11 18L11 6C11 4.3431 12.3431 3 14 3C16.485 3 18.7364 4.0084 20.364 5.636Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 4C18.4183 4 22 7.5817 22 12C22 16.4183 18.4183 20 14 20C12.8954 20 12 19.1046 12 18L12 6C12 4.8954 12.8954 4 14 4ZM2 7H8M2 12H8M2 17H8"/>
    </svg>
  )
}
