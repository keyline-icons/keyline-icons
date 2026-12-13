import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ReduceMotion({ size = 24, ...props }: IconProps) {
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
      <path d="M18 3C20.2091 3 22 4.7909 22 7C22 9.2091 20.2091 11 18 11C15.7909 11 14 9.2091 14 7C14 4.7909 15.7909 3 18 3ZM1 7L11 7M5 3L11.6754 3M5 11L11.6754 11M7 17C8.1046 17 9 17.8954 9 19C9 20.1046 8.1046 21 7 21C5.8954 21 5 20.1046 5 19C5 17.8954 5.8954 17 7 17ZM1 19L5 19M9 19L23 19"/>
    </svg>
  )
}
