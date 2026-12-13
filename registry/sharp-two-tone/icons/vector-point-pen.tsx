import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPointPen({ size = 24, ...props }: IconProps) {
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
      <path d="M8 4L14 4C14.5523 4 15 4.4477 15 5L15 11C15 11.5523 14.5523 12 14 12L8 12C7.4477 12 7 11.5523 7 11L7 5C7 4.4477 7.4477 4 8 4ZM15.7573 15.2186L17.8787 13.0973C18.4413 12.5348 19.2043 12.2186 20 12.2186C21.6569 12.2186 23 13.5618 23 15.2186C23 16.0143 22.684 16.7774 22.1213 17.34L17.8786 21.5826C17.7582 21.7031 17.6089 21.7907 17.4451 21.8373L13.4925 22.9616C13.4035 22.987 13.3114 22.9998 13.2189 22.9998C12.6666 22.9998 12.2189 22.5521 12.2189 21.9998C12.2189 21.9073 12.2317 21.8152 12.257 21.7262L13.3812 17.7735C13.4278 17.6097 13.5155 17.4605 13.636 17.34L15.7573 15.2186Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 5L14 5L14 11L8 11L8 5ZM2 17L2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2L22 1M21.4142 16.6329L17.1715 20.8755L13.2189 21.9998L14.3431 18.0471L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
