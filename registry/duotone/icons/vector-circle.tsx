import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M3.9372 15.9989C2.2207 12.538 2.9044 8.3677 5.636 5.636C8.3677 2.9044 12.538 2.2207 15.9989 3.9372M20.0628 8.0011C21.7793 11.462 21.0956 15.6323 18.364 18.364C15.6323 21.0956 11.462 21.7793 8.0011 20.0628" strokeOpacity="0.4"/>
      <path d="M17 2L20 2C21.1046 2 22 2.8954 22 4L22 7C22 8.1046 21.1046 9 20 9L17 9C15.8954 9 15 8.1046 15 7L15 4C15 2.8954 15.8954 2 17 2ZM4 15L7 15C8.1046 15 9 15.8954 9 17L9 20C9 21.1046 8.1046 22 7 22L4 22C2.8954 22 2 21.1046 2 20L2 17C2 15.8954 2.8954 15 4 15Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
