import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleSlash2({ size = 24, ...props }: IconProps) {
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
      <path d="M20.8604 7.36523C21.5867 8.75101 22 10.3269 22 12C22 17.5228 17.5228 22 12 22C10.3269 22 8.75101 21.5867 7.36523 20.8604L20.8604 7.36523ZM12 2C13.6644 2 15.2328 2.40861 16.6133 3.12793L3.12793 16.6133C2.40861 15.2328 2 13.6644 2 12C2 6.4772 6.4772 2 12 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M21 12C21 16.9706 16.9706 21 12 21C7.0294 21 3 16.9706 3 12C3 7.0294 7.0294 3 12 3C16.9706 3 21 7.0294 21 12ZM1.7071 22.2929L22.2929 1.7071" fill="none"/>
    </svg>
  )
}
