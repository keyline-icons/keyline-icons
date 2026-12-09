import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21 21C20.9999 21.5523 20.5522 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5523 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891L6.2239 6.2239ZM8.2805 4.6236L11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 17.3431Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.6141 11.0785L2 10.7782L6.9366 6.9366M4 9.2218L4 21L20 21L20 20M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
