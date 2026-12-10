import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Resolution4k({ size = 24, ...props }: IconProps) {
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
      <path d="M22 3C22.5523 3 23 3.4477 23 4L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 4C1 3.4477 1.4477 3 2 3L22 3ZM4.998 7.25L4.998 13.5996C4.998 14.0138 5.3338 14.3496 5.748 14.3496L8.373 14.3496L8.373 16.75L9.873 16.75L9.873 14.3496L10.998 14.3496L10.998 12.8496L9.873 12.8496L9.873 7.25L8.373 7.25L8.373 12.8496L6.498 12.8496L6.498 7.25L4.998 7.25ZM12.998 7.25L12.998 16.75L14.498 16.75L14.498 13.249L15.3262 12.3359L17.6953 16.5479L19.0029 15.8125L16.3887 11.165L19.0029 8.2842L17.8916 7.2764L14.498 11.0166L14.498 7.25L12.998 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
