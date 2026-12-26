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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9998 21.5522 20.5521 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5522 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891ZM8 16.4858L9.4142 17.9L16 11.3142L14.5858 9.9ZM9.8 11.33C9.8 10.5568 9.1732 9.93 8.4 9.93C7.6268 9.93 7 10.5568 7 11.33C7 12.1032 7.6268 12.73 8.4 12.73C9.1732 12.73 9.8 12.1032 9.8 11.33ZM17 16.47C17 15.6968 16.3732 15.07 15.6 15.07C14.8268 15.07 14.2 15.6968 14.2 16.47C14.2 17.2432 14.8268 17.87 15.6 17.87C16.3732 17.87 17 17.2432 17 16.47Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
