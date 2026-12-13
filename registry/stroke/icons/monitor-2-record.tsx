import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Record({ size = 24, ...props }: IconProps) {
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
      <path d="M10 3L5 3C3.3431 3 2 4.3431 2 6L2 14C2 15.6569 3.3431 17 5 17L19 17C20.2713 17 21.4046 16.1986 21.8284 15M12 17L12 21M8 21L16 21M18 3C20.2091 3 22 4.7909 22 7C22 9.2091 20.2091 11 18 11C15.7909 11 14 9.2091 14 7C14 4.7909 15.7909 3 18 3Z"/>
      <path d="M18 6C18.5523 6 19 6.4477 19 7C19 7.5523 18.5523 8 18 8C17.4477 8 17 7.5523 17 7C17 6.4477 17.4477 6 18 6Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
