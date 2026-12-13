import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ScaleDown({ size = 24, ...props }: IconProps) {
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
      <path d="M2 11C2 10.4477 2.4477 10 3 10L13 10C13.5523 10 14 10.4477 14 11L14 21C14 21.5523 13.5523 22 13 22L3 22C2.4477 22 2 21.5523 2 21L2 11Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 11L13 11L13 21L3 21L3 11ZM21.2929 2.7071L16.1464 7.8536M16 3L16 8L21 8"/>
      <path d="M3 7L3 3L7 3M9 3L13 3M21 11L21 15M21 17L21 21L17 21" strokeOpacity="0.4"/>
    </svg>
  )
}
