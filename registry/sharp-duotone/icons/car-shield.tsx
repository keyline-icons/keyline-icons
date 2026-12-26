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
      <path d="M20 11L12 11L12 16C12 16.5523 11.5523 17 11 17L6.7808 17L6.4701 18.2425C6.3589 18.6877 5.9589 19 5.5 19L2 19C1.4477 19 1 18.5523 1 18L1 8C0.9998 7.6426 1.1905 7.3124 1.5 7.1338L1.5 6L3.693 6L5.5812 1.6052C5.739 1.238 6.1003 1 6.5 1L15.5 1C15.8997 1 16.261 1.238 16.4188 1.6053L18.3069 6L20.5 6L20.5 7.1338C20.8095 7.3124 21.0002 7.6426 21 8L21 10C21 10.5523 20.5523 11 20 11Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.4402 7L7.1587 3L14.8413 3L16.5598 7ZM8 10.5L8 13.5L6 13.5L6 10.5Z" fill="currentColor" stroke="none"/>
      <path d="M22 15.4476L22 19.2779L21.3928 20.0631C20.8667 20.7434 20.0327 21.5058 18.863 21.9355C18.6288 22.0215 18.3712 22.0215 18.137 21.9355C16.9673 21.5058 16.1333 20.7434 15.6073 20.0631L15 19.2778L15 15.4476L15.5173 15.3862C16.6758 15.2488 17.5504 14.6703 18.0731 14.1632C18.2974 13.9456 18.7026 13.9456 18.9269 14.1632C19.4496 14.6703 20.3242 15.2488 21.4827 15.3862Z"/>
    </svg>
  )
}
