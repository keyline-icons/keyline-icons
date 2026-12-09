import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Fence({ size = 24, ...props }: IconProps) {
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
      <path d="M4 13.1498L4 7.2995C4 6.9866 4.0979 6.6821 4.279 6.4281L6.2794 3.6277C6.5781 3.2094 7.0434 2.9995 7.5 2.9995C7.9566 2.9995 8.4219 3.2094 8.7207 3.6277L10.7206 6.4277C10.9021 6.6821 11 6.9866 11 7.2995L11 19C11 20.1046 10.1046 21 9 21L6 21C4.8954 21 4 20.1046 4 19ZM13 13.1498L13 7.2995C13 6.9866 13.0979 6.6821 13.279 6.4281L15.2794 3.6277C15.5781 3.2094 16.0434 2.9995 16.5 2.9995C16.9566 2.9995 17.4219 3.2094 17.7207 3.6277L19.7206 6.4277C19.9021 6.6821 20 6.9866 20 7.2995L20 19C20 20.1046 19.1046 21 18 21L15 21C13.8954 21 13 20.1046 13 19Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 19L5 7.2995C5 7.1953 5.0326 7.0937 5.0931 7.0089L7.0931 4.2089C7.2925 3.9297 7.7075 3.9297 7.9069 4.2089L9.9069 7.0089C9.9674 7.0937 10 7.1953 10 7.2995L10 19C10 19.5523 9.5523 20 9 20L6 20C5.4477 20 5 19.5523 5 19ZM14 19L14 7.2995C14 7.1953 14.0326 7.0937 14.0931 7.0089L16.0931 4.2089C16.2925 3.9297 16.7075 3.9297 16.9069 4.2089L18.9069 7.0089C18.9674 7.0937 19 7.1953 19 7.2995L19 19C19 19.5523 18.5523 20 18 20L15 20C14.4477 20 14 19.5523 14 19ZM2 9L5 9M10 9L14 9M19 9L22 9M2 15L5 15M10 15L14 15M19 15L22 15"/>
    </svg>
  )
}
