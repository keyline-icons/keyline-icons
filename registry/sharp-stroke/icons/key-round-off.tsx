import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function KeyRoundOff({ size = 24, ...props }: IconProps) {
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
      <path d="M10.25 10.25L2 18.5L2 22L5.5 22L7 20.5L9.5 20.5L9.5 18L12 18L12 15.5L13.75 13.75M17.9524 13.6752C20.3076 12.8651 22 10.6302 22 8C22 4.6863 19.3137 2 16 2C13.3698 2 11.1349 3.6924 10.3248 6.0476M14.7071 9.2929L17.2929 6.7071M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
