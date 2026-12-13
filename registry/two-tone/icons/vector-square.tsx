import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorSquare({ size = 24, ...props }: IconProps) {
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
      <path d="M3 1L6 1C7.1046 1 8 1.8954 8 3L8 6C8 7.1046 7.1046 8 6 8L3 8C1.8954 8 1 7.1046 1 6L1 3C1 1.8954 1.8954 1 3 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM18 16L21 16C22.1046 16 23 16.8954 23 18L23 21C23 22.1046 22.1046 23 21 23L18 23C16.8954 23 16 22.1046 16 21L16 18C16 16.8954 16.8954 16 18 16ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 2L6 2C6.5523 2 7 2.4477 7 3L7 6C7 6.5523 6.5523 7 6 7L3 7C2.4477 7 2 6.5523 2 6L2 3C2 2.4477 2.4477 2 3 2ZM18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM18 17L21 17C21.5523 17 22 17.4477 22 18L22 21C22 21.5523 21.5523 22 21 22L18 22C17.4477 22 17 21.5523 17 21L17 18C17 17.4477 17.4477 17 18 17ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM7 4.5L17 4.5M19.5 7L19.5 17M17 19.5L7 19.5M4.5 17L4.5 7"/>
    </svg>
  )
}
