import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CableCar({ size = 24, ...props }: IconProps) {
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
      <path d="M13 9L16 9C18.2092 9 20 10.7908 20 13L20 15L20 18C20 20.2092 18.2092 22 16 22L8 22C5.7908 22 4 20.2092 4 18L4 15L4 13C4 10.7908 5.7908 9 8 9L11 9L11 5.0001L13 5.0001ZM6 13L6 14L11 14L11 11L8 11C6.8954 11 6 11.8954 6 13ZM13 11L13 14L18 14L18 13C18 11.8954 17.1046 11 16 11Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.1961 7.1608L12 5L22.8167 2.9831"/>
    </svg>
  )
}
