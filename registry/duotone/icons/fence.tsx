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
      <path d="M2 9L5 9M10 9L14 9M19 9L22 9M2 15L5 15M10 15L14 15M19 15L22 15" strokeOpacity="0.4"/>
      <path d="M4 13.1498L4 7.2995C4 6.9866 4.0979 6.6821 4.279 6.4281L6.2794 3.6277C6.5781 3.2094 7.0434 2.9995 7.5 2.9995C7.9566 2.9995 8.4219 3.2094 8.7207 3.6277L10.7206 6.4277C10.9021 6.6821 11 6.9866 11 7.2995L11 19C11 20.1046 10.1046 21 9 21L6 21C4.8954 21 4 20.1046 4 19ZM13 13.1498L13 7.2995C13 6.9866 13.0979 6.6821 13.279 6.4281L15.2794 3.6277C15.5781 3.2094 16.0434 2.9995 16.5 2.9995C16.9566 2.9995 17.4219 3.2094 17.7207 3.6277L19.7206 6.4277C19.9021 6.6821 20 6.9866 20 7.2995L20 19C20 20.1046 19.1046 21 18 21L15 21C13.8954 21 13 20.1046 13 19Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
