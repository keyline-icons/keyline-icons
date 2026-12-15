import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function OrbInfinity({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M9.4 8.8C8.7076 8.2807 7.8655 8 7 8C4.7909 8 3 9.7909 3 12C3 14.2091 4.7909 16 7 16C7.8655 16 8.7076 15.7193 9.4 15.2L12 13.25L14.6 15.2C15.2924 15.7193 16.1345 16 17 16C19.2091 16 21 14.2091 21 12C21 9.7909 19.2091 8 17 8C16.1345 8 15.2924 8.2807 14.6 8.8L12 10.75ZM8.2 10.4L10.3333 12L8.2 13.6C7.8538 13.8596 7.4327 14 7 14C5.8954 14 5 13.1046 5 12C5 10.8954 5.8954 10 7 10C7.4327 10 7.8538 10.1404 8.2 10.4ZM15.8 10.4C16.1462 10.1404 16.5673 10 17 10C18.1046 10 19 10.8954 19 12C19 13.1046 18.1046 14 17 14C16.5673 14 16.1462 13.8596 15.8 13.6L13.6667 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
