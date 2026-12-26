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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11 16L6 16L5.8722 16.5113C5.6535 17.3862 4.8673 18 3.9654 18C2.88 18 2 17.12 2 16.0346L2 11C2 9.6937 2.8348 8.5825 4 8.1707C4.3128 8.0602 4.6494 8 5 8L17 8C17.3506 8 17.6872 8.0602 18 8.1707C18.9224 8.4967 19.6377 9.261 19.8958 10.2133M4 8.1707L4.3518 7L5.7199 3.8157C6.1932 2.714 7.2771 2 8.4762 2L13.5238 2C14.7229 2 15.8068 2.714 16.2801 3.8157L17.6482 7L18 8.1707M4.3518 7L2.5 7M17.6482 7L19.5 7M7 11.5L7 12.5M15.5173 15.3862C16.6758 15.2487 17.5504 14.6703 18.0731 14.1633C18.2974 13.9456 18.7026 13.9456 18.9269 14.1633C19.4496 14.6703 20.3242 15.2487 21.4827 15.3862C21.7669 15.4199 22 15.6409 22 15.9175L22 17.8747C22 18.651 21.8736 19.4412 21.3928 20.0631C20.8667 20.7434 20.0327 21.5058 18.863 21.9355C18.6288 22.0215 18.3712 22.0215 18.137 21.9355C16.9673 21.5058 16.1332 20.7434 15.6073 20.0631C15.1264 19.4412 15 18.651 15 17.8747L15 15.9175C15 15.6409 15.2331 15.4199 15.5173 15.3862Z"/>
    </svg>
  )
}
