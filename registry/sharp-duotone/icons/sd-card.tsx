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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 7C2 6.7348 2.1054 6.4804 2.2929 6.2929L7.2929 1.2929C7.4804 1.1054 7.7348 1 8 1L21 1C21.5523 1 22 1.4477 22 2L22 22C22 22.5523 21.5523 23 21 23L3 23C2.4477 23 2 22.5523 2 22L2 7Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M8 6.25L8 12L10 12L10 6.25ZM12 6.25L12 12L14 12L14 6.25ZM16 6.25L16 12L18 12L18 6.25Z" fill="currentColor"/>
    </svg>
  )
}
