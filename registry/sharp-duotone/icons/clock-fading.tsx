import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClockFading({ size = 24, ...props }: IconProps) {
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
      <path d="M11 2L12 2C17.5228 2 22 6.4772 22 12C22 17.5228 17.5228 22 12 22C9.017 22 6.1897 20.6683 4.29 18.3684L3.99 18.0052M2.336 14.6999L2.18 13.8887C2.0603 13.2662 2 12.6338 2 12C2 11.3662 2.0603 10.7338 2.18 10.1113L2.336 9.3001M3.99 5.9947L4.29 5.6316C5.0992 4.652 6.0876 3.8356 7.2024 3.226L7.7226 2.9415" strokeOpacity="0.4"/>
      <path d="M12 5L12 12L18 12"/>
    </svg>
  )
}
