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
      <path d="M12 19.1355C9.6771 19.1355 7.3483 19.6586 5.1288 20.7122L5.1239 20.7145C4.1575 21.1668 3.1185 21.0609 2.3216 20.5484C1.5268 20.0372 1 19.1393 1 18.0847L1 5.9153C1 4.8607 1.5268 3.9628 2.3216 3.4516C3.1185 2.9391 4.1575 2.8332 5.1239 3.2855L5.1288 3.2878C9.5575 5.3901 14.4425 5.3901 18.8712 3.2878L18.8761 3.2855C19.8425 2.8332 20.8815 2.9391 21.6784 3.4516C22.4732 3.9628 23 4.8607 23 5.9153L23 18.0847C23 19.1393 22.4732 20.0372 21.6784 20.5484C20.8815 21.0609 19.8425 21.1668 18.8761 20.7145L18.8712 20.7122C16.6517 19.6586 14.3229 19.1355 12 19.1355Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4.7 4.1912C9.4 6.4223 14.6 6.4223 19.3 4.1912C20.6 3.5828 22 4.4955 22 5.9153L22 18.0847C22 19.5045 20.6 20.4172 19.3 19.8088C14.6 17.5777 9.4 17.5777 4.7 19.8088C3.4 20.4172 2 19.5045 2 18.0847L2 5.9153C2 4.4955 3.4 3.5828 4.7 4.1912ZM8 18.45L13.6062 12.6282C14.1202 12.0944 14.9471 12.016 15.5523 12.4437L22 17"/>
      <path d="M9 10C9 10.8284 8.3284 11.5 7.5 11.5C6.6716 11.5 6 10.8284 6 10C6 9.1716 6.6716 8.5 7.5 8.5C8.3284 8.5 9 9.1716 9 10Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
