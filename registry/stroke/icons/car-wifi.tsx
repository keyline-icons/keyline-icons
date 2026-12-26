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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6 15L18 15M6 15C4.8954 15 4 15.895 4 17L4 20C4 21.105 4.8954 22 6 22C7.1046 22 8 21.105 8 20L16 20C16 21.105 16.8954 22 18 22C19.1046 22 20 21.105 20 20L20 17C20 15.895 19.1046 15 18 15M6 15L7.1807 12.219C7.4943 11.48 8.2191 11 9.0217 11L14.9783 11C15.7809 11 16.5057 11.48 16.8193 12.219L18 15M6.4245 14L4.5 14M17.5755 14L19.5 14M9.3333 7.0186C10.0667 6.3626 11.0161 6 12 6C12.9839 6 13.9333 6.3626 14.6667 7.0186M6.6667 4.0372C8.1334 2.7253 10.0322 2 12 2C13.9678 2 15.8666 2.7253 17.3333 4.0372"/>
    </svg>
  )
}
