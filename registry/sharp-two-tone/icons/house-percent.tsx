import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HousePercent({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9999 21.5523 20.5522 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5523 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.6141 11.0785L12 2.9963L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M8.7071 17.1929L15.2929 10.6071"/>
      <path d="M9.8 11.33C9.8 12.1032 9.1732 12.73 8.4 12.73C7.6268 12.73 7 12.1032 7 11.33C7 10.5568 7.6268 9.93 8.4 9.93C9.1732 9.93 9.8 10.5568 9.8 11.33ZM17 16.47C17 17.2432 16.3732 17.87 15.6 17.87C14.8268 17.87 14.2 17.2432 14.2 16.47C14.2 15.6968 14.8268 15.07 15.6 15.07C16.3732 15.07 17 15.6968 17 16.47Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
