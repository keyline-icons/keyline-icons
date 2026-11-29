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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14 12L20 12C20.5523 12 21 12.4477 21 13L21 22C21 22.5523 20.5523 23 20 23L2 23C1.4477 23 1 22.5523 1 22L1 4C1 3.4477 1.4477 3 2 3L10 3L10 5.0001L8 5.0001L8 12.0001Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M8 14L14 14L14 21L8 21ZM3 7.5L6 7.5L6 9.5L3 9.5ZM3 12L6 12L6 14L3 14ZM3 16.5L6 16.5L6 18.5L3 18.5ZM16 16.5L19 16.5L19 18.5L16 18.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M19 1L19 9M15 5L23 5"/>
    </svg>
  )
}
