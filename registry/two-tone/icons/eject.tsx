import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Eject({ size = 24, ...props }: IconProps) {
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
      <path d="M6 17C4.8436 17 3.7902 16.3354 3.2923 15.2916L3.2924 15.2917C2.7943 14.2479 2.9408 13.011 3.6684 12.1123L10.4456 3.7416L10.4455 3.7416C10.8253 3.2724 11.3966 3 12 3C12.6034 3 13.1747 3.2724 13.5545 3.7416L13.5544 3.7416L20.3316 12.1123C21.0592 13.011 21.2057 14.2479 20.7076 15.2917L20.7077 15.2916C20.2098 16.3354 19.1564 17 18 17L6 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 16C5.2291 16 4.5268 15.5569 4.1949 14.8611C3.8629 14.1653 3.9605 13.3407 4.4456 12.7415L11.2228 4.3708C11.4127 4.1362 11.6983 4 12 4C12.3017 4 12.5873 4.1362 12.7772 4.3708L19.5544 12.7415C20.0395 13.3407 20.1371 14.1653 19.8051 14.8611C19.4732 15.5569 18.7709 16 18 16ZM4 20L20 20"/>
    </svg>
  )
}
