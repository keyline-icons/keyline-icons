import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileDashedArrowDown({ size = 24, ...props }: IconProps) {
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
      <path d="M4 6C4 3.7909 5.7909 2 8 2L9.5 2M14 2L20 8M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M10 22L8 22C5.7909 22 4 20.2091 4 18M4 13.5L4 10.5" strokeOpacity="0.4"/>
      <path d="M17 16L17 22M14 19L17 22L20 19"/>
    </svg>
  )
}
