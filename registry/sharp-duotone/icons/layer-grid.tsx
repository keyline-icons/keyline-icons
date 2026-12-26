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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.518 3.1238C11.6657 3.0426 11.8315 3 12 3C12.1685 3 12.3343 3.0426 12.482 3.1238L22.482 8.6252C22.8015 8.801 23 9.1367 23 9.5014L23 14.4986C23 14.8633 22.8015 15.199 22.482 15.3748L12.482 20.8762C12.3343 20.9574 12.1685 21 12 21C11.8315 21 11.6657 20.9574 11.518 20.8762L1.518 15.3748C1.1985 15.199 1 14.8633 1 14.4986L1 9.5014C1 9.1367 1.1985 8.801 1.518 8.6252Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M17.0032 13.4731L12.4919 16.022C12.3418 16.1068 12.1724 16.1514 12 16.1514C11.8276 16.1514 11.6582 16.1068 11.5081 16.022L6.9968 13.4731L12 10.6835ZM14.0535 9.5386L19.064 6.7448L22.482 8.6252C22.8015 8.801 23 9.1367 23 9.5014L23 10.0849L19.0431 12.3206ZM7.0032 5.6076L11.518 3.1238C11.6657 3.0426 11.8315 3 12 3C12.1685 3 12.3343 3.0426 12.482 3.1238L16.9968 5.6076L12 8.3936ZM9.9465 9.5385L4.9569 12.3206L1 10.0849L1 9.5014C1 9.1367 1.1985 8.801 1.518 8.6252L4.936 6.7448Z" fill="currentColor"/>
    </svg>
  )
}
