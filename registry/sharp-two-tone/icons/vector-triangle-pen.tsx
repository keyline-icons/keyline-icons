import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorTrianglePen({ size = 24, ...props }: IconProps) {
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
      <path d="M2 1L7 1C7.5523 1 8 1.4477 8 2L8 7C8 7.5523 7.5523 8 7 8L2 8C1.4477 8 1 7.5523 1 7L1 2C1 1.4477 1.4477 1 2 1ZM17 1L22 1C22.5523 1 23 1.4477 23 2L23 7C23 7.5523 22.5523 8 22 8L17 8C16.4477 8 16 7.5523 16 7L16 2C16 1.4477 16.4477 1 17 1ZM2 16L7 16C7.5523 16 8 16.4477 8 17L8 22C8 22.5523 7.5523 23 7 23L2 23C1.4477 23 1 22.5523 1 22L1 17C1 16.4477 1.4477 16 2 16ZM15.7573 15.2186L17.8787 13.0973C18.4413 12.5348 19.2043 12.2186 20 12.2186C21.6569 12.2186 23 13.5618 23 15.2186C23 16.0143 22.684 16.7774 22.1213 17.34L17.8786 21.5826C17.7582 21.7031 17.6089 21.7907 17.4451 21.8373L13.4925 22.9616C13.4035 22.987 13.3114 22.9998 13.2189 22.9998C12.6666 22.9998 12.2189 22.5521 12.2189 21.9998C12.2189 21.9073 12.2317 21.8152 12.257 21.7262L13.3812 17.7735C13.4278 17.6097 13.5155 17.4605 13.636 17.34L15.7573 15.2186Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M4.5 7L4.5 17M21.4142 16.6329L17.1715 20.8755L13.2189 21.9998L14.3431 18.0471L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
