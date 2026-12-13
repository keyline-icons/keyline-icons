import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointMinus({ size = 24, ...props }: IconProps) {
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
      <path d="M9 7L13 7C14.1046 7 15 7.8954 15 9L15 13C15 14.1046 14.1046 15 13 15L9 15C7.8954 15 7 14.1046 7 13L7 9C7 7.8954 7.8954 7 9 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 8L13 8C13.5523 8 14 8.4477 14 9L14 13C14 13.5523 13.5523 14 13 14L9 14C8.4477 14 8 13.5523 8 13L8 9C8 8.4477 8.4477 8 9 8ZM2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5M16 19L22 19"/>
    </svg>
  )
}
