import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WheelchairFast({ size = 24, ...props }: IconProps) {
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
      <path d="M17.079 19.43L16.694 19.73C15.639 20.55 14.339 21 13 21C9.686 21 7 18.31 7 15C7 13.22 7.773 11.63 9 10.53L9.333 10.23" strokeOpacity="0.4"/>
      <path d="M13 8V15H19.101L21.054 20.67M13 11H18M2 4H9M2 8H6"/>
      <path d="M15 4C15 5.1 14.105 6 13 6C11.895 6 11 5.1 11 4C11 2.9 11.895 2 13 2C14.105 2 15 2.9 15 4Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
