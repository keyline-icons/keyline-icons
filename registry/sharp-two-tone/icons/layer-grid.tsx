import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LayerGrid({ size = 24, ...props }: IconProps) {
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
      <path d="M11.518 3.1238C11.6657 3.0426 11.8315 3 12 3C12.1685 3 12.3343 3.0426 12.482 3.1238L22.482 8.6252C22.8015 8.801 23 9.1367 23 9.5014L23 14.4986C23 14.8633 22.8015 15.199 22.482 15.3748L12.482 20.8762C12.3343 20.9574 12.1685 21 12 21C11.8315 21 11.6657 20.9574 11.518 20.8762L1.518 15.3748C1.1985 15.199 1 14.8633 1 14.4986L1 9.5014C1 9.1367 1.1985 8.801 1.518 8.6252Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 4L22 9.5014L22 14.4986L12 20L2 14.4986L2 9.5014ZM2 9.5014L12 15.1514L22 9.5014M12 15.1514L12 20M17 6.7507L7 12.3264M7 6.7507L17 12.3264"/>
    </svg>
  )
}
