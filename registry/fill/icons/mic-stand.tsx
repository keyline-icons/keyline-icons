import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MicStand({ size = 24, ...props }: IconProps) {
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
      <path d="M8.933 1.43C7.8089 0.9682 6.5906 0.8856 5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4092 9.1775 2.0176 10.2364 2.9255 11.0442C3.1455 11.24 3.4407 11.3288 3.7323 11.287C4.0239 11.2451 4.2822 11.0768 4.4383 10.827L9.401 2.8849C9.5571 2.6351 9.5951 2.3292 9.5049 2.0488C9.4147 1.7684 9.2054 1.542 8.933 1.43ZM7.7832 12.4064C7.8702 12.3905 7.957 12.3726 8.0435 12.3526L18.6973 17.8797C19.2717 18.1776 19.9221 18.2321 20.5078 18.072C21.0935 17.9119 21.6257 17.534 21.9687 16.9853L22.6209 15.9415C22.9637 15.3928 23.07 14.7488 22.9571 14.1522C22.8443 13.5555 22.5102 12.9948 21.9905 12.6092L12.3527 5.4567C12.3327 5.3701 12.3108 5.2842 12.2869 5.1989C12.18 4.8176 11.8582 4.5352 11.4661 4.4789C11.0741 4.4226 10.6858 4.6029 10.4759 4.9388L6.7555 10.8928C6.5456 11.2287 6.5538 11.6568 6.7762 11.9844C6.9987 12.3121 7.3936 12.4776 7.7832 12.4064Z" fill="currentColor" stroke="none"/>
      <path d="M11 12.7598L11 22M6 22L16 22"/>
    </svg>
  )
}
