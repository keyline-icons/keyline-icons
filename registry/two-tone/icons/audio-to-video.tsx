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
      <path d="M13 5C13 4.4477 13.4477 4 14 4L19 4C21.2091 4 23 5.7909 23 8L23 19C23 21.2091 21.2091 23 19 23L8 23C5.7909 23 4 21.2091 4 19L4 11C4 10.4477 4.4477 10 5 10L8.6 10C11.0301 10 13 8.0301 13 5.6L13 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5M14 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 11"/>
      <path d="M11 11.27C11 10.67 11.6106 10.3 12.0813 10.62L15.8339 13.17C16.0554 13.32 16.0554 13.68 15.8339 13.83L12.0813 16.38C11.6106 16.7 11 16.33 11 15.73L11 11.27Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
