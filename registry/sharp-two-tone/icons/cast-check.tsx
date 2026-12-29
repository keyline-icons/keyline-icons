import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CastCheck({ size = 24, ...props }: IconProps) {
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
      <path d="M2 9L2 4L13 4M22 13L22 20L13 20" strokeOpacity="0.4"/>
      <path d="M1 16L2 16C4.209 16 6 17.791 6 20L6 21M1 12L2 12C6.418 12 10 15.582 10 20L10 21"/>
      <path d="M3 20C3 20.552 2.552 21 2 21C1.448 21 1 20.552 1 20C1 19.448 1.448 19 2 19C2.552 19 3 19.448 3 20Z" fill="currentColor" stroke="none"/>
      <path d="M15.7071 6.7071L18 9L22.2929 4.7071"/>
    </svg>
  )
}
