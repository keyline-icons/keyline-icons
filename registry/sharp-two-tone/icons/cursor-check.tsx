import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorCheck({ size = 24, ...props }: IconProps) {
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
      <path d="M6.9137 21.3097L1.0509 3.3097C0.7955 2.5258 1.5451 1.7871 2.3252 2.0538L20.3252 8.2081C21.1705 8.4971 21.2415 9.665 20.4375 10.0543L12.954 13.6783L8.7444 21.4751C8.3268 22.2487 7.1859 22.1456 6.9137 21.3097Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7.8628 21L2 3L20 9.1543L12.2258 12.919ZM15.7071 17.7071L18 20L22.2929 15.7071"/>
    </svg>
  )
}
