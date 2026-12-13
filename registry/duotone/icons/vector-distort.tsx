import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorDistort({ size = 24, ...props }: IconProps) {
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
      <path d="M7 5L17 7M18.875 10L17.125 17M14 18.5L9 16.5M6.0455 13L4.9545 7" strokeOpacity="0.4"/>
      <path d="M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 4L21 4C22.1046 4 23 4.8954 23 6L23 9C23 10.1046 22.1046 11 21 11L18 11C16.8954 11 16 10.1046 16 9L16 6C16 4.8954 16.8954 4 18 4ZM15 16L18 16C19.1046 16 20 16.8954 20 18L20 21C20 22.1046 19.1046 23 18 23L15 23C13.8954 23 13 22.1046 13 21L13 18C13 16.8954 13.8954 16 15 16ZM5 12L8 12C9.1046 12 10 12.8954 10 14L10 17C10 18.1046 9.1046 19 8 19L5 19C3.8954 19 3 18.1046 3 17L3 14C3 12.8954 3.8954 12 5 12Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
