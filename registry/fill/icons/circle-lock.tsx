import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleLock({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12ZM7.5 12.5L7.5 15.5C7.5 16.6046 8.3954 17.5 9.5 17.5L14.5 17.5C15.6046 17.5 16.5 16.6046 16.5 15.5L16.5 12.5C16.5 11.588 15.883 10.7915 15 10.5635L15 9.5C15 7.8431 13.6569 6.5 12 6.5C10.3431 6.5 9 7.8431 9 9.5L9 10.5635C8.117 10.7915 7.5 11.588 7.5 12.5ZM11 10.5L11 9.5C11 8.9477 11.4477 8.5 12 8.5C12.5523 8.5 13 8.9477 13 9.5L13 10.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
