import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Vacuum({ size = 24, ...props }: IconProps) {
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
      <path d="M13 20L15.5351 20C16.2267 21.1956 17.5194 22 19 22C21.2092 22 23 20.2092 23 18L23 13C23 12.1775 22.6631 11.4204 22.1213 10.8787C21.5796 10.3369 20.8225 10 20 10L14 10C12.9014 10 11.8943 10.4488 11.1716 11.1716C10.4488 11.8943 10 12.9014 10 14L10 17C10 17.8225 10.3369 18.5796 10.8787 19.1213C11.4204 19.6631 12.1775 20 13 20ZM21 18C21 19.1046 20.1046 20 19 20C17.8954 20 17 19.1046 17 18C17 16.8954 17.8954 16 19 16C20.1046 16 21 16.8954 21 18Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 21L7 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11"/>
    </svg>
  )
}
