import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShuttleSpace({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C13.7339 2 14.6763 3.7863 15.3 5.5C15.71 6.6264 16 7.8006 16 9L16 12L21 19L21 20.5L16 20.5L16 22L8 22L8 20.5L3 20.5L3 19L8 12L8 9C8 7.8006 8.29 6.6264 8.7 5.5C9.3237 3.7863 10.2661 2 12 2ZM12 13.5L12 22"/>
    </svg>
  )
}
