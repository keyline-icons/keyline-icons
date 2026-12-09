import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BinOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19 19L19 22C19 22.5523 18.5523 23 18 23L6 23C5.4477 23 5 22.5523 5 22L5 6L6 6ZM9.6569 6L21 6L21 8L19 8L19 15.3431ZM15 3L9 3L9 1L15 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 7L7 7M18 18L18 22L6 22L6 7L7 7M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
