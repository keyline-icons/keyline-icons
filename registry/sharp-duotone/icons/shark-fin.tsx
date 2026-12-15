import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SharkFin({ size = 24, ...props }: IconProps) {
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
      <path d="M16 14.5C16.36 14.121 16.776 13.807 17.228 13.566L18.069 13.025C17.12 11.553 16.589 9.752 16.6 8.006C16.604 7.425 16.667 6.629 16.794 5.791C16.921 4.954 17.111 4.07 17.354 3.301C17.46 2.963 17.38 2.593 17.142 2.33C16.904 2.066 16.544 1.949 16.197 2.021C14.806 2.309 13.369 2.697 12.014 3.246C10.658 3.794 9.38 4.503 8.327 5.46C6.198 7.391 4.84 10.029 4.507 12.884L5.5 13C6.823 13 8.088 13.54 9 14.5C9.912 15.46 11.177 16 12.5 16C13.823 16 15.088 15.46 16 14.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.725 14.7894L2 14.5C2.9123 13.54 4.1772 13 5.5 13C6.8228 13 8.0877 13.54 9 14.5C9.9123 15.46 11.1772 16 12.5 16C13.8228 16 15.0877 15.46 16 14.5C16.9123 13.54 18.1772 13 19.5 13C20.4 13 21.3 13.25 22 13.7L22.4592 13.9952M1.725 19.7894L2 19.5C2.9123 18.54 4.1772 18 5.5 18C6.8228 18 8.0877 18.54 9 19.5C9.9123 20.46 11.1772 21 12.5 21C13.8228 21 15.0877 20.46 16 19.5C16.9123 18.54 18.1772 18 19.5 18C20.4 18 21.3 18.25 22 18.7L22.4592 18.9952"/>
    </svg>
  )
}
