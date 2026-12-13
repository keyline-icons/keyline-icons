import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AudioToVideo({ size = 24, ...props }: IconProps) {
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
      <path d="M13 5C13 4.4477 13.4477 4 14 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 11C4 10.4477 4.4477 10 5 10L8.6 10C11.0301 10 13 8.0301 13 5.6L13 5ZM11 11.27L11 15.73C11 16.33 11.6106 16.7 12.0813 16.38L15.8339 13.83C16.0554 13.68 16.0554 13.32 15.8339 13.17L12.0813 10.62C11.6106 10.3 11 10.67 11 11.27Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5"/>
    </svg>
  )
}
