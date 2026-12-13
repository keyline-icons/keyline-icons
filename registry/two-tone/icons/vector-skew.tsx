import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorSkew({ size = 24, ...props }: IconProps) {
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
      <path d="M8 1L11 1C12.1046 1 13 1.8954 13 3L13 6C13 7.1046 12.1046 8 11 8L8 8C6.8954 8 6 7.1046 6 6L6 3C6 1.8954 6.8954 1 8 1ZM18 1L21 1C22.1046 1 23 1.8954 23 3L23 6C23 7.1046 22.1046 8 21 8L18 8C16.8954 8 16 7.1046 16 6L16 3C16 1.8954 16.8954 1 18 1ZM13 16L16 16C17.1046 16 18 16.8954 18 18L18 21C18 22.1046 17.1046 23 16 23L13 23C11.8954 23 11 22.1046 11 21L11 18C11 16.8954 11.8954 16 13 16ZM3 16L6 16C7.1046 16 8 16.8954 8 18L8 21C8 22.1046 7.1046 23 6 23L3 23C1.8954 23 1 22.1046 1 21L1 18C1 16.8954 1.8954 16 3 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 2L11 2C11.5523 2 12 2.4477 12 3L12 6C12 6.5523 11.5523 7 11 7L8 7C7.4477 7 7 6.5523 7 6L7 3C7 2.4477 7.4477 2 8 2ZM18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM13 17L16 17C16.5523 17 17 17.4477 17 18L17 21C17 21.5523 16.5523 22 16 22L13 22C12.4477 22 12 21.5523 12 21L12 18C12 17.4477 12.4477 17 13 17ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM12 4.5L17 4.5M18.6667 7L15.3333 17M12 19.5L7 19.5M5.3333 17L8.6667 7"/>
    </svg>
  )
}
