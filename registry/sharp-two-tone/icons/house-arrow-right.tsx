import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseArrowRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 3.207C11.7469 2.926 12.253 2.926 12.6142 3.207L13 3.5068L13 11L21 11L21 22C20.9999 22.5522 20.5522 23 20 23L4 23C3.4478 23 3.0001 22.5522 3 22L3 12.2666L2.2285 12.8672L1 11.2891Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.6141 12.0785L2 11.7782L12 3.9963L12.3859 4.2966M4 10.2218L4 22L20 22L20 12L20 11M9 22L9 19C9 17.3431 10.3431 16 12 16C13.6569 16 15 17.3431 15 19L15 22M15 5L22 5M18.7071 1.7071L22 5L18.7071 8.2929"/>
    </svg>
  )
}
