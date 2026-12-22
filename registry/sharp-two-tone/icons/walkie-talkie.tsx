import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WalkieTalkie({ size = 24, ...props }: IconProps) {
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
      <path d="M17 7L7 7C6.4477 7 6 7.4477 6 8L6 22C6 22.5523 6.4477 23 7 23L17 23C17.5523 23 18 22.5523 18 22L18 8C18 7.4477 17.5523 7 17 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7 8L17 8L17 22L7 22ZM9 8L9 1M15 8L15 5M7 13L17 13"/>
      <path d="M13.5 17.5C13.5 18.3285 12.8285 19 12 19C11.1716 19 10.5 18.3285 10.5 17.5C10.5 16.6716 11.1716 16 12 16C12.8285 16 13.5 16.6716 13.5 17.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
