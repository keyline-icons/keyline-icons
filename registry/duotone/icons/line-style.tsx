import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineStyle({ size = 24, ...props }: IconProps) {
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
      <path d="M3 12L6 12M10.5 12L13.5 12M18 12L21 12" strokeOpacity="0.4"/>
      <path d="M3 18C3.5523 18 4 18.4477 4 19C4 19.5523 3.5523 20 3 20C2.4477 20 2 19.5523 2 19C2 18.4477 2.4477 18 3 18ZM7.5 18C8.0523 18 8.5 18.4477 8.5 19C8.5 19.5523 8.0523 20 7.5 20C6.9477 20 6.5 19.5523 6.5 19C6.5 18.4477 6.9477 18 7.5 18ZM12 18C12.5523 18 13 18.4477 13 19C13 19.5523 12.5523 20 12 20C11.4477 20 11 19.5523 11 19C11 18.4477 11.4477 18 12 18ZM16.5 18C17.0523 18 17.5 18.4477 17.5 19C17.5 19.5523 17.0523 20 16.5 20C15.9477 20 15.5 19.5523 15.5 19C15.5 18.4477 15.9477 18 16.5 18ZM21 18C21.5523 18 22 18.4477 22 19C22 19.5523 21.5523 20 21 20C20.4477 20 20 19.5523 20 19C20 18.4477 20.4477 18 21 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 5L21 5"/>
    </svg>
  )
}
