import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cleaver({ size = 24, ...props }: IconProps) {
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
      <path d="M13.1602 18.7916L9.2629 15.6738L5.4523 20.4371C5.1676 20.7929 4.7366 21 4.281 21C3.9403 21 3.6099 20.8841 3.3439 20.6713L2.563 20.0466C2.2072 19.762 2 19.331 2 18.8753C2 18.5347 2.116 18.2043 2.3287 17.9383L13.9791 3.3753C14.1689 3.138 14.4562 3 14.76 3C14.987 3 15.2074 3.0772 15.3847 3.2191L21.6247 8.211C21.8619 8.4008 22 8.6881 22 8.9919C22 9.0814 21.988 9.1705 21.9643 9.2568C20.8737 13.2273 17.8892 16.9577 14.255 18.8934C14.1103 18.9705 13.9488 19.0108 13.7849 19.0108C13.5578 19.0108 13.3375 18.9335 13.1602 18.7916ZM6.1394 13.175L9.2629 15.6738"/>
      <path d="M16.2285 8.2167C16.2285 8.769 15.7808 9.2167 15.2285 9.2167C14.6763 9.2167 14.2285 8.769 14.2285 8.2167C14.2285 7.6644 14.6763 7.2167 15.2285 7.2167C15.7808 7.2167 16.2285 7.6644 16.2285 8.2167Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
