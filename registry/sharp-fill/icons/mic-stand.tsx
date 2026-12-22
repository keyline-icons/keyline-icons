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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8.933 1.43C7.8089 0.9682 6.5906 0.8856 5.4565 1.1474C4.0242 1.4781 2.712 2.3615 1.8738 3.703C1.0355 5.0445 0.8167 6.6112 1.1474 8.0435C1.4092 9.1775 2.0176 10.2364 2.9255 11.0442C3.1455 11.24 3.4407 11.3288 3.7323 11.287C4.0239 11.2451 4.2822 11.0768 4.4383 10.827L9.401 2.8849C9.5571 2.6351 9.5951 2.3292 9.5049 2.0488C9.4147 1.7684 9.2054 1.542 8.933 1.43ZM7.7832 12.4064C7.8702 12.3905 7.957 12.3726 8.0435 12.3526L19.3665 18.2269C19.8293 18.4669 20.3988 18.3112 20.6751 17.8691L22.8481 14.3914C23.1243 13.9493 23.0146 13.3691 22.5959 13.0585L12.3526 5.4566C12.3326 5.3701 12.3107 5.2842 12.2868 5.199C12.18 4.8177 11.8581 4.5353 11.4661 4.479C11.074 4.4227 10.6857 4.603 10.4758 4.9389L6.7555 10.8927C6.5457 11.2286 6.5538 11.6567 6.7763 11.9843C6.9987 12.312 7.3936 12.4775 7.7832 12.4064Z" fill="currentColor" stroke="none"/>
      <path d="M11 12.7598L11 22M5 22L17 22"/>
    </svg>
  )
}
