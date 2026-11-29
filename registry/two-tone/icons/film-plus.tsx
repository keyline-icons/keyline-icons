import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilmPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M21 13L21 19C21 21.2091 19.2091 23 17 23L5 23C2.7909 23 1 21.2091 1 19L1 7C1 4.7909 2.7909 3 5 3L9 3.0001C9.5497 3.0001 9.9958 3.4435 10 3.9922L10 10.0001C10 11.099 10.8863 11.9909 11.9831 12L20 12C20.5523 12 21 12.4477 21 13Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M20 13L20 19C20 20.6569 18.6569 22 17 22L5 22C3.3431 22 2 20.6569 2 19L2 7C2 5.3431 3.3431 4 5 4L9 4M7 4L7 22M15 13L15 22M2 13L20 13M2 8.5L7 8.5M2 17.5L7 17.5M15 17.5L20 17.5M19 2L19 8M16 5L22 5"/>
    </svg>
  )
}
