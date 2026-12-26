import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxRotateRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11.1056 2.2111C11.3833 2.0722 11.6895 1.9999 12 1.9999C12.3105 1.9999 12.6167 2.0722 12.8944 2.2111L17.6444 4.5861C18.322 4.9249 18.75 5.6174 18.75 6.3749L18.75 11.5081C18.75 12.2656 18.322 12.9582 17.6444 13.297L12.8944 15.672C12.6167 15.8108 12.3105 15.8831 12 15.8831C11.6895 15.8831 11.3833 15.8108 11.1056 15.672L6.3556 13.297C5.678 12.9582 5.25 12.2656 5.25 11.5081L5.25 6.3749C5.25 5.6174 5.678 4.9249 6.3556 4.5861Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.25 6.3749C5.25 5.6174 5.678 4.9249 6.3556 4.5861L11.1056 2.2111C11.3833 2.0722 11.6895 1.9999 12 1.9999C12.3105 1.9999 12.6167 2.0722 12.8944 2.2111L17.6444 4.5861C18.322 4.9249 18.75 5.6174 18.75 6.3749L12.4472 9.5263C12.3084 9.5958 12.1552 9.6319 12 9.6319C11.8448 9.6319 11.6916 9.5958 11.5528 9.5263Z" fill="currentColor" stroke="none"/>
      <path d="M2 16.8579C4.5299 19.3877 7.9246 20.8647 11.5001 20.9912C15.0756 21.1176 18.5662 19.8842 21.2685 17.5394M17.8579 16.8579L22 16.8579L22 21"/>
    </svg>
  )
}
