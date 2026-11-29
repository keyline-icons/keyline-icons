import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineTriangleLeftHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M7.4472 8.6056L12.4472 11.1056C12.786 11.275 13 11.6212 13 12C13 12.3788 12.786 12.725 12.4472 12.8944L2.4472 17.8944C2.3084 17.9639 2.1552 18 2 18C1.4477 18 1 17.5523 1 17L1 7C1 6.4477 1.4477 6 2 6C2.1552 6 2.3084 6.0361 2.4472 6.1056Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 7L12 12L2 17ZM12 12L23 12"/>
    </svg>
  )
}
