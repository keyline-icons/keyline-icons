import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandbagOff({ size = 24, ...props }: IconProps) {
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
      <path d="M8.6851 4.7607C9.4042 3.6983 10.6206 3 12 3C14.2091 3 16 4.7909 16 7M20 20L20 21L4 21L4 7L7 7M11.6569 7L20 7L20 15.3431M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
