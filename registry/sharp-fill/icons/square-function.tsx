import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareFunction({ size = 24, ...props }: IconProps) {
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
      <path d="M21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2ZM14.6895 6C13.4985 6 12.4512 6.78928 12.124 7.93457L11.5654 9.89062L9.5 9.89062L9.5 11.8906L10.9932 11.8906L9.95605 15.5215C9.8742 15.8081 9.61261 16.0059 9.31445 16.0059C9.13255 16.0058 8.95903 15.9312 8.83301 15.7998L8.67773 15.6387L7.23438 17.0225L7.38867 17.1846C7.8918 17.7093 8.58745 18.0058 9.31445 18.0059C10.5054 18.0059 11.5527 17.2166 11.8799 16.0713L13.0742 11.8906L15.0596 11.8906L15.0596 9.89062L13.6455 9.89062L14.0469 8.48438C14.1287 8.19779 14.3913 8 14.6895 8C14.8711 8.00008 15.045 8.07401 15.1709 8.20508L15.3262 8.36719L16.7695 6.9834L16.6152 6.82129L16.417 6.63574C15.937 6.22756 15.3254 6.00007 14.6895 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
