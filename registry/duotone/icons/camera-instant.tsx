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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.4979 1L6.5021 1C5.4035 1 4.3964 1.4488 3.6737 2.1716C2.9509 2.8943 2.5021 3.9014 2.5021 5L2.502 10.8287L1.1434 14.6655C0.8727 15.4298 0.9904 16.2808 1.4584 16.9429C1.9264 17.6049 2.7535 18 3.5643 18L3.5643 21C3.5643 21.5464 3.7893 22.0535 4.1501 22.4142C4.5109 22.775 5.018 23 5.5643 23L18.4357 23C18.982 23 19.4891 22.775 19.8499 22.4142C20.2107 22.0535 20.4357 21.5464 20.4357 21L20.4357 18C21.2465 18 22.0736 17.6049 22.5416 16.9429C23.0096 16.2808 23.1273 15.4298 22.8566 14.6655L21.4979 10.8282L21.4979 5C21.4979 3.9014 21.0491 2.8943 20.3263 2.1716C19.6036 1.4488 18.5965 1 17.4979 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.5622 10.5C15.5622 11.8807 14.443 13 13.0622 13C11.6815 13 10.5622 11.8807 10.5622 10.5C10.5622 9.1193 11.6815 8 13.0622 8C14.443 8 15.5622 9.1193 15.5622 10.5Z"/>
      <path d="M8.751 6C8.751 6.5523 8.3033 7 7.751 7C7.1987 7 6.751 6.5523 6.751 6C6.751 5.4477 7.1987 5 7.751 5C8.3033 5 8.751 5.4477 8.751 6ZM5.5643 18L18.4357 18L18.4357 21L5.5643 21Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
