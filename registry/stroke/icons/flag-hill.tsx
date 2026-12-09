import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FlagHill({ size = 24, ...props }: IconProps) {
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
      <path d="M3 21C2.4477 21 2 20.5523 2 20C2 19.7795 2.0729 19.5651 2.2074 19.3903C5.4716 15.1301 8.7358 13 12 13C15.2642 13 18.5284 15.1301 21.7926 19.3903C21.9271 19.5651 22 19.7795 22 20C22 20.5523 21.5523 21 21 21ZM12 3L12 13M12 3.6937C12 3.4176 12.2239 3.1937 12.5 3.1937C12.5537 3.1937 12.6071 3.2024 12.6581 3.2194L18.154 5.0513C18.5623 5.1874 18.8377 5.5696 18.8377 6C18.8377 6.4304 18.5623 6.8126 18.154 6.9487L12.6581 8.7806C12.6071 8.7976 12.5537 8.8063 12.5 8.8063C12.2239 8.8063 12 8.5824 12 8.3063Z"/>
    </svg>
  )
}
