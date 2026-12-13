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
      <path d="M3 2L6 2C6.5523 2 7 2.4477 7 3L7 6C7 6.5523 6.5523 7 6 7L3 7C2.4477 7 2 6.5523 2 6L2 3C2 2.4477 2.4477 2 3 2ZM18 5L21 5C21.5523 5 22 5.4477 22 6L22 9C22 9.5523 21.5523 10 21 10L18 10C17.4477 10 17 9.5523 17 9L17 6C17 5.4477 17.4477 5 18 5ZM15 17L18 17C18.5523 17 19 17.4477 19 18L19 21C19 21.5523 18.5523 22 18 22L15 22C14.4477 22 14 21.5523 14 21L14 18C14 17.4477 14.4477 17 15 17ZM5 13L8 13C8.5523 13 9 13.4477 9 14L9 17C9 17.5523 8.5523 18 8 18L5 18C4.4477 18 4 17.5523 4 17L4 14C4 13.4477 4.4477 13 5 13ZM7 5L17 7M18.875 10L17.125 17M14 18.5L9 16.5M6.0455 13L4.9545 7"/>
    </svg>
  )
}
