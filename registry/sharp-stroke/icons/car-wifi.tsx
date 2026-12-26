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
      <path d="M6 15L18 15M6 15C4.895 15 4 15.895 4 17L4 20C4 21.105 4.895 22 6 22C7.105 22 8 21.105 8 20L16 20C16 21.105 16.895 22 18 22C19.105 22 20 21.105 20 20L20 17C20 15.895 19.105 15 18 15M6 15L7.698 11L16.302 11L18 15M6.424 14L3.5 14M17.575 14L20.5 14M9.0501 7.2719L9.3333 7.0186C10.0667 6.3626 11.0161 6 12 6C12.9839 6 13.9333 6.3626 14.6667 7.0186L14.9499 7.2719M6.3336 4.3352L6.6667 4.0372C8.1334 2.7253 10.0322 2 12 2C13.9678 2 15.8666 2.7253 17.3333 4.0372L17.6664 4.3352"/>
    </svg>
  )
}
