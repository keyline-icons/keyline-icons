import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShelvingUnit({ size = 24, ...props }: IconProps) {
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
      <path d="M2 3L22 3M2 11L22 11M2 19L22 19M5 3L5 21M19 3L19 21M9 11L9 8C9 7.4477 9.4477 7 10 7L13 7C13.5523 7 14 7.4477 14 8L14 11M15 17C15 18.1046 14.1046 19 13 19C11.8954 19 11 18.1046 11 17C11 15.8954 11.8954 15 13 15C14.1046 15 15 15.8954 15 17Z"/>
    </svg>
  )
}
