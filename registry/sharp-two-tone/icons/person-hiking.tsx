import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonHiking({ size = 24, ...props }: IconProps) {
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
      <path d="M12 7H6C5.4477 7 5 7.4477 5 8V14C5 14.5523 5.4477 15 6 15H11L12 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 14L6 14L6 8L12 8L14.5 12L18 12M12 8L11 14L13 17.5L14.0179 22.8118M18 8L18 23M8.8913 17.5145L8 19L5.8504 22.4738" fill="none"/>
      <path d="M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
