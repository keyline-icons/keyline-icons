import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareRadical({ size = 24, ...props }: IconProps) {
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
      <path d="M21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2ZM12.9375 7.25C12.4895 7.25 12.0959 7.54821 11.9746 7.97949L10.5176 13.1582L9.59082 11.5098C9.4544 11.2672 9.22272 11.0923 8.95215 11.0273C8.71514 10.9705 8.46652 11.0028 8.25293 11.1152L8.16406 11.168L6.3125 12.4023L7.42188 14.0664L8.37598 13.4297L9.95605 16.2402C10.1542 16.5926 10.5459 16.7912 10.9473 16.7432C11.3485 16.695 11.6816 16.4096 11.791 16.0205L13.6953 9.25L17.6875 9.25L17.6875 7.25L12.9375 7.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
