import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bucket({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2C16.9706 2 21 3.3431 21 5C21 6.6569 16.9706 8 12 8C7.0294 8 3 6.6569 3 5C3 3.3431 7.0294 2 12 2ZM3 5L5.2 22L18.8 22L21 5M1.8483 8.7572L2 9C3.7117 11.7392 6.1286 13.9262 8.5999 16L15.4001 16C17.8714 13.9262 20.2883 11.7392 22 9L22.1517 8.7572"/>
    </svg>
  )
}
