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
      <path d="M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 4L21 4C22.1046 4 23 4.8954 23 6L23 9C23 10.1046 22.1046 11 21 11L18 11C16.8954 11 16 10.1046 16 9L16 6C16 4.8954 16.8954 4 18 4ZM15 16L18 16C19.1046 16 20 16.8954 20 18L20 21C20 22.1046 19.1046 23 18 23L15 23C13.8954 23 13 22.1046 13 21L13 18C13 16.8954 13.8954 16 15 16ZM5 12L8 12C9.1046 12 10 12.8954 10 14L10 17C10 18.1046 9.1046 19 8 19L5 19C3.8954 19 3 18.1046 3 17L3 14C3 12.8954 3.8954 12 5 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 2L6 2C6.5523 2 7 2.4477 7 3L7 6C7 6.5523 6.5523 7 6 7L3 7C2.4477 7 2 6.5523 2 6L2 3C2 2.4477 2.4477 2 3 2ZM18 5L21 5C21.5523 5 22 5.4477 22 6L22 9C22 9.5523 21.5523 10 21 10L18 10C17.4477 10 17 9.5523 17 9L17 6C17 5.4477 17.4477 5 18 5ZM15 17L18 17C18.5523 17 19 17.4477 19 18L19 21C19 21.5523 18.5523 22 18 22L15 22C14.4477 22 14 21.5523 14 21L14 18C14 17.4477 14.4477 17 15 17ZM5 13L8 13C8.5523 13 9 13.4477 9 14L9 17C9 17.5523 8.5523 18 8 18L5 18C4.4477 18 4 17.5523 4 17L4 14C4 13.4477 4.4477 13 5 13ZM7 5L17 7M18.875 10L17.125 17M14 18.5L9 16.5M6.0455 13L4.9545 7"/>
    </svg>
  )
}
