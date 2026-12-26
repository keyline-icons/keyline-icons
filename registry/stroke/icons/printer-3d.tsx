import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Printer3d({ size = 24, ...props }: IconProps) {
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
      <path d="M8 2.5C8 2.2239 8.2239 2 8.5 2L15.5 2C15.7761 2 16 2.2239 16 2.5L16 6.7929C16 6.9255 15.9473 7.0527 15.8536 7.1464L13.1464 9.8536C13.0527 9.9473 12.9255 10 12.7929 10L11.2071 10C11.0745 10 10.9473 9.9473 10.8536 9.8536L8.1464 7.1464C8.0527 7.0527 8 6.9255 8 6.7929ZM2 4L8 4M16 4L22 4M8 14L16 14M6 18L18 18M4 22L20 22"/>
    </svg>
  )
}
