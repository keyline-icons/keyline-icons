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
      <path d="M21 20C21 21.657 19.6569 23 18 23C16.6941 23 15.5859 22.165 15.1738 21L8.8262 21C8.4141 22.165 7.3059 23 6 23C4.3431 23 3 21.657 3 20L3 17C3 16.143 3.3615 15.373 3.9375 14.826C3.6736 14.646 3.5 14.344 3.5 14C3.5 13.448 3.9477 13 4.5 13L5.7627 13L6.2598 11.828C6.7301 10.72 7.8176 10 9.0215 10L14.9785 10C16.1824 10 17.2699 10.72 17.7402 11.828L18.2373 13L19.5 13C20.0523 13 20.5 13.448 20.5 14C20.5 14.344 20.3264 14.646 20.0625 14.826C20.6385 15.373 21 16.143 21 17Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 15L18 15M6 15C4.8954 15 4 15.895 4 17L4 20C4 21.105 4.8954 22 6 22C7.1046 22 8 21.105 8 20L16 20C16 21.105 16.8954 22 18 22C19.1046 22 20 21.105 20 20L20 17C20 15.895 19.1046 15 18 15M6 15L7.1807 12.219C7.4943 11.48 8.2191 11 9.0217 11L14.9783 11C15.7809 11 16.5057 11.48 16.8193 12.219L18 15M6.4245 14L4.5 14M17.5755 14L19.5 14M9.3333 7.0186C10.0667 6.3626 11.0161 6 12 6C12.9839 6 13.9333 6.3626 14.6667 7.0186M6.6667 4.0372C8.1334 2.7253 10.0322 2 12 2C13.9678 2 15.8666 2.7253 17.3333 4.0372"/>
    </svg>
  )
}
