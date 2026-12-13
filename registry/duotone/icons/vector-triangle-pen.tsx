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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M7 4.5L17 4.5M4.5 7L4.5 17" strokeOpacity="0.4"/>
      <path d="M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16ZM15.7991 15.1769L17.8787 13.0973C18.4413 12.5348 19.2043 12.2186 20 12.2186C21.6569 12.2186 23 13.5618 23 15.2186C23 16.0143 22.684 16.7774 22.1213 17.34L17.9621 21.4991C17.7978 21.6634 17.5971 21.7878 17.3754 21.8616L14.1938 22.9222C13.6089 23.1172 13.0289 22.9299 12.6588 22.5597C12.2887 22.1896 12.1016 21.6096 12.2965 21.0248L13.3571 17.8428C13.4309 17.622 13.5546 17.4214 13.7195 17.2565L15.7991 15.1769Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
