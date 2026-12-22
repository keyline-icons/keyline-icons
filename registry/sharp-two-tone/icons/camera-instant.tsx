import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraInstant({ size = 24, ...props }: IconProps) {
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
      <path d="M20.4979 1L3.5021 1C2.9498 1 2.5021 1.4477 2.5021 2L2.5021 10.8767L1.0299 16.7571C0.9551 17.0559 1.0222 17.3725 1.2117 17.6153C1.4012 17.8581 1.692 18 2 18L3.5643 18L3.5643 22C3.5643 22.5523 4.012 23 4.5643 23L19.4357 23C19.988 23 20.4357 22.5523 20.4357 22L20.4357 18L22 18C22.308 18 22.5988 17.8581 22.7883 17.6153C22.9778 17.3725 23.0449 17.0559 22.9701 16.7571L21.4979 10.8767L21.4979 2C21.4979 1.4477 21.0502 1 20.4979 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3.5021 2L20.4979 2L20.4979 11L22 17L2 17L3.5021 11ZM15.5622 10.5C15.5622 11.8807 14.443 13 13.0622 13C11.6815 13 10.5622 11.8807 10.5622 10.5C10.5622 9.1193 11.6815 8 13.0622 8C14.443 8 15.5622 9.1193 15.5622 10.5ZM4.5643 17L4.5643 22L19.4357 22L19.4357 17"/>
      <path d="M8.751 6C8.751 6.5523 8.3033 7 7.751 7C7.1987 7 6.751 6.5523 6.751 6C6.751 5.4477 7.1987 5 7.751 5C8.3033 5 8.751 5.4477 8.751 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
