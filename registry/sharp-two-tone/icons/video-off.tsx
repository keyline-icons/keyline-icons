import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VideoOff({ size = 24, ...props }: IconProps) {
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
      <path d="M18 18C18 18.5523 17.5523 19 17 19L2 19C1.4477 19 1 18.5523 1 18L1 6C1 5.4477 1.4477 5 2 5L5 5ZM8.6569 5L17 5C17.5523 5 18 5.4477 18 6L18 8.3818L21.5527 6.6055C21.8626 6.4505 22.2306 6.4673 22.5254 6.6494C22.8202 6.8316 23 7.1534 23 7.5L23 16.5C23 16.8466 22.8202 17.1684 22.5254 17.3506C22.2306 17.5326 21.8626 17.5495 21.5527 17.3945L20.5501 16.8932Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M17 17L17 18L2 18L2 6L6 6M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
