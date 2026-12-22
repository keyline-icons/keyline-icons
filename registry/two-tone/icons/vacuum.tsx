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
      <path d="M13 20L15.5351 20C16.2267 21.1956 17.5194 22 19 22C21.2092 22 23 20.2092 23 18L23 13C23 12.1775 22.6631 11.4204 22.1213 10.8787C21.5796 10.3369 20.8225 10 20 10L14 10C12.9014 10 11.8943 10.4488 11.1716 11.1716C10.4488 11.8943 10 12.9014 10 14L10 17C10 17.8225 10.3369 18.5796 10.8787 19.1213C11.4204 19.6631 12.1775 20 13 20Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 21L7 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11M22 18C22 19.6569 20.6569 21 19 21C17.3431 21 16 19.6569 16 18C16 16.3431 17.3431 15 19 15C20.6569 15 22 16.3431 22 18ZM16.17 19L13 19C11.8954 19 11 18.1046 11 17L11 14C11 12.3431 12.3431 11 14 11L20 11C21.1046 11 22 11.8954 22 13L22 18"/>
    </svg>
  )
}
