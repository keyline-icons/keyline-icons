import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CarShield({ size = 24, ...props }: IconProps) {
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
      <path d="M20 11L12 11L12 16C12 16.5523 11.5523 17 11 17L6.7808 17L6.4701 18.2425C6.3589 18.6877 5.9589 19 5.5 19L2 19C1.4477 19 1 18.5523 1 18L1 8C1 7.4477 1.4477 7 2 7L3.3076 7L3.3941 6.7122C3.405 6.6759 3.418 6.6401 3.433 6.6052L5.5812 1.6052C5.739 1.238 6.1003 1 6.5 1L15.5 1C15.8997 1 16.261 1.238 16.4188 1.6053L18.567 6.6053C18.582 6.6401 18.595 6.6758 18.6059 6.7122L18.6924 7L20 7C20.5523 7 21 7.4477 21 8L21 10C21 10.5523 20.5523 11 20 11Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 16L6 16L5.5 18L2 18L2 8L20 8L20 11M4.0513 8L4.3518 7L6.5 2L15.5 2L17.6482 7L17.9487 8M4.3518 7L1.5 7M17.6482 7L20.5 7M7 10.5L7 13.5M22 15.4476L22 19.2779L21.3928 20.0631C20.8667 20.7434 20.0327 21.5058 18.863 21.9355C18.6288 22.0215 18.3712 22.0215 18.137 21.9355C16.9673 21.5058 16.1333 20.7434 15.6073 20.0631L15 19.2778L15 15.4476L15.5173 15.3862C16.6758 15.2488 17.5504 14.6703 18.0731 14.1632C18.2974 13.9456 18.7026 13.9456 18.9269 14.1632C19.4496 14.6703 20.3242 15.2488 21.4827 15.3862Z"/>
    </svg>
  )
}
