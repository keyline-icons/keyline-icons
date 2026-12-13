import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquarePlayOff({ size = 24, ...props }: IconProps) {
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
      <path d="M20.1213 20.1213C19.5587 20.6839 18.7956 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 5.2044 3.3161 4.4413 3.8787 3.8787M8.6569 3L18 3C19.6569 3 21 4.3431 21 6L21 15.3431M8.5999 8.5999C8.5101 8.7533 8.4627 8.9278 8.4627 9.1055L8.4627 14.8945C8.4627 15.4467 8.9104 15.8945 9.4627 15.8945C9.6502 15.8945 9.8338 15.8418 9.9927 15.7425L13.531 13.531M2 2L22 22"/>
    </svg>
  )
}
