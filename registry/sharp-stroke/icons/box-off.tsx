import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.6973 10.6103L22 6.8477M8.0538 3.913L12 2L22 6.8477L22 17.1523M12 12L12 22M18.735 18.735L12 22L2 17.1523L2 6.8477L5.265 5.265M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
