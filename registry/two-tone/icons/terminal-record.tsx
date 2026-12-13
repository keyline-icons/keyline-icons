import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TerminalRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M18 4C20.7614 4 23 6.2386 23 9C23 11.7614 20.7614 14 18 14C15.2386 14 13 11.7614 13 9C13 6.2386 15.2386 4 18 4Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19M18 5C20.2091 5 22 6.7909 22 9C22 11.2091 20.2091 13 18 13C15.7909 13 14 11.2091 14 9C14 6.7909 15.7909 5 18 5Z"/>
      <path d="M18 8C18.5523 8 19 8.4477 19 9C19 9.5523 18.5523 10 18 10C17.4477 10 17 9.5523 17 9C17 8.4477 17.4477 8 18 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
