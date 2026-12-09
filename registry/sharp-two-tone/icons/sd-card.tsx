import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SdCard({ size = 24, ...props }: IconProps) {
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
      <path d="M2 7C2 6.7348 2.1054 6.4804 2.2929 6.2929L7.2929 1.2929C7.4804 1.1054 7.7348 1 8 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L3 23C2.4477 23 2 22.5523 2 22L2 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 7L8 2L21 2L21 22L3 22L3 7ZM9 6.25L9 12M13 6.25L13 12M17 6.25L17 12"/>
    </svg>
  )
}
