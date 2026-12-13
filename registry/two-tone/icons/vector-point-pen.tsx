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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9 4L13 4C14.1046 4 15 4.8954 15 6L15 10C15 11.1046 14.1046 12 13 12L9 12C7.8954 12 7 11.1046 7 10L7 6C7 4.8954 7.8954 4 9 4ZM15.7991 15.1769L17.8787 13.0973C18.4413 12.5348 19.2043 12.2186 20 12.2186C21.6569 12.2186 23 13.5618 23 15.2186C23 16.0143 22.684 16.7774 22.1213 17.34L17.9621 21.4991C17.7978 21.6634 17.5971 21.7878 17.3754 21.8616L14.1938 22.9222C13.6089 23.1172 13.0289 22.9299 12.6588 22.5597C12.2887 22.1896 12.1016 21.6096 12.2965 21.0248L13.3571 17.8428C13.4309 17.622 13.5546 17.4214 13.7195 17.2565L15.7991 15.1769Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 5L13 5C13.5523 5 14 5.4477 14 6L14 10C14 10.5523 13.5523 11 13 11L9 11C8.4477 11 8 10.5523 8 10L8 6C8 5.4477 8.4477 5 9 5ZM2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2M21.4142 16.6329L17.255 20.792C17.2001 20.8469 17.1332 20.8883 17.0596 20.9128L13.8776 21.9735C13.4867 22.1038 13.1149 21.7319 13.2452 21.341L14.3058 18.159C14.3304 18.0854 14.3717 18.0185 14.4266 17.9636L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z"/>
    </svg>
  )
}
