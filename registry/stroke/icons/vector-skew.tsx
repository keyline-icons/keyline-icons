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
      <path d="M8 2L11 2C11.5523 2 12 2.4477 12 3L12 6C12 6.5523 11.5523 7 11 7L8 7C7.4477 7 7 6.5523 7 6L7 3C7 2.4477 7.4477 2 8 2ZM18 2L21 2C21.5523 2 22 2.4477 22 3L22 6C22 6.5523 21.5523 7 21 7L18 7C17.4477 7 17 6.5523 17 6L17 3C17 2.4477 17.4477 2 18 2ZM13 17L16 17C16.5523 17 17 17.4477 17 18L17 21C17 21.5523 16.5523 22 16 22L13 22C12.4477 22 12 21.5523 12 21L12 18C12 17.4477 12.4477 17 13 17ZM3 17L6 17C6.5523 17 7 17.4477 7 18L7 21C7 21.5523 6.5523 22 6 22L3 22C2.4477 22 2 21.5523 2 21L2 18C2 17.4477 2.4477 17 3 17ZM12 4.5L17 4.5M18.6667 7L15.3333 17M12 19.5L7 19.5M5.3333 17L8.6667 7"/>
    </svg>
  )
}
