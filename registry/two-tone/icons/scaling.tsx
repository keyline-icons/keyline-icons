import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Scaling({ size = 24, ...props }: IconProps) {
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
      <path d="M10.1213 13.8787C10.6631 14.4205 11 15.1718 11 16L11 19C11 20.6569 9.6569 22 8 22L5 22C3.3431 22 2 20.6569 2 19L2 16C2 14.3431 3.3431 13 5 13L8 13C8.8282 13 9.5795 13.3369 10.1213 13.8787Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5 14H8C9.1046 14 10 14.8954 10 16V19C10 20.1046 9.1046 21 8 21H5C3.8954 21 3 20.1046 3 19V16C3 14.8954 3.8954 14 5 14ZM12.2426 11.7574L16.4 7.6M13 7H16.5C16.7761 7 17 7.2239 17 7.5V11"/>
      <path d="M3 6C3 4.3431 4.3431 3 6 3M10.5 3H13.5M18 3C19.6569 3 21 4.3431 21 6M21 10.5V13.5M21 18C21 19.6569 19.6569 21 18 21" strokeOpacity="0.4"/>
    </svg>
  )
}
