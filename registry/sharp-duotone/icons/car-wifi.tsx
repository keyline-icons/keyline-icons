import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarWifi({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.302 10C16.703 10 17.066 10.24 17.223 10.609L18.237 13L20.5 13L20.5 15.346C20.794 15.809 21 16.411 21 17L21 20C21 21.657 19.657 23 18 23C16.776 23 15.631 22.051 15.164 21L8.825 21C8.391 22.124 7.276 23 6 23C4.343 23 3 21.657 3 20L3 17C3 16.327 3.125 15.839 3.5 15.339L3.5 13L5.762 13L6.777 10.609C6.934 10.24 7.297 10 7.698 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.641 12L16.489 14L7.511 14L8.359 12Z" fill="currentColor" stroke="none"/>
      <path d="M9.0501 7.2719L9.3333 7.0186C10.0667 6.3626 11.0161 6 12 6C12.9839 6 13.9333 6.3626 14.6667 7.0186L14.9499 7.2719M6.3336 4.3352L6.6667 4.0372C8.1334 2.7253 10.0322 2 12 2C13.9678 2 15.8666 2.7253 17.3333 4.0372L17.6664 4.3352"/>
    </svg>
  )
}
