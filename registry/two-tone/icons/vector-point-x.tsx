import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointX({ size = 24, ...props }: IconProps) {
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
      <path d="M9 5L13 5C14.1046 5 15 5.8954 15 7L15 11C15 12.1046 14.1046 13 13 13L9 13C7.8954 13 7 12.1046 7 11L7 7C7 5.8954 7.8954 5 9 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 6L13 6C13.5523 6 14 6.4477 14 7L14 11C14 11.5523 13.5523 12 13 12L9 12C8.4477 12 8 11.5523 8 11L8 7C8 6.4477 8.4477 6 9 6ZM2 17C2 13 4.5 9 8 9M14 9C18 9 22 7 22 3M16 15L22 21M22 15L16 21"/>
    </svg>
  )
}
