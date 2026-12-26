import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageSquareBookmark({ size = 24, ...props }: IconProps) {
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
      <path d="M22 15.7475L22 17C22 17.5523 21.5523 18 21 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L10 2C10.5523 2 11 2.4477 11 3L11 14.7475L21 14.7475C21.5523 14.7475 22 15.1952 22 15.7475Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M21 14.7475L21 17L7 17L3 21L3 3L11 3M14 3L21 3L21 11.75L17.5 10.1848L14 11.75Z"/>
    </svg>
  )
}
