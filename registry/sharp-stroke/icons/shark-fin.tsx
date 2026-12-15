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
      <path d="M5.5 13C5.8055 10.3845 7.049 7.9685 9 6.2C10.87 4.5 13.7 3.56 16.4 3C15.8732 4.6695 15.6079 6.708 15.6 8C15.5881 9.9498 16.172 11.9273 17.228 13.5664M1.725 14.7894L2 14.5C2.9123 13.54 4.1772 13 5.5 13C6.8228 13 8.0877 13.54 9 14.5C9.9123 15.46 11.1772 16 12.5 16C13.8228 16 15.0877 15.46 16 14.5C16.9123 13.54 18.1772 13 19.5 13C20.4 13 21.3 13.25 22 13.7L22.4592 13.9952M1.725 19.7894L2 19.5C2.9123 18.54 4.1772 18 5.5 18C6.8228 18 8.0877 18.54 9 19.5C9.9123 20.46 11.1772 21 12.5 21C13.8228 21 15.0877 20.46 16 19.5C16.9123 18.54 18.1772 18 19.5 18C20.4 18 21.3 18.25 22 18.7L22.4592 18.9952"/>
    </svg>
  )
}
