import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Panorama({ size = 24, ...props }: IconProps) {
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
      <path d="M4.7 4.1912C9.4 6.4223 14.6 6.4223 19.3 4.1912C20.6 3.5828 22 4.4955 22 5.9153L22 18.0847C22 19.5045 20.6 20.4172 19.3 19.8088C14.6 17.5777 9.4 17.5777 4.7 19.8088C3.4 20.4172 2 19.5045 2 18.0847L2 5.9153C2 4.4955 3.4 3.5828 4.7 4.1912ZM8 18.45L13.6062 12.6282C14.1202 12.0944 14.9471 12.016 15.5523 12.4437L22 17"/>
      <path d="M9 10C9 10.8284 8.3284 11.5 7.5 11.5C6.6716 11.5 6 10.8284 6 10C6 9.1716 6.6716 8.5 7.5 8.5C8.3284 8.5 9 9.1716 9 10Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
