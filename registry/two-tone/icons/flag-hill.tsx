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
      <path d="M3 22C1.8954 22 1 21.1046 1 20C1 19.559 1.1458 19.1302 1.4149 18.7805C4.746 14.4329 8.2687 12 12 12C15.7313 12 19.254 14.4329 22.5864 18.7821C22.8542 19.1302 23 19.559 23 20C23 21.1046 22.1046 22 21 22ZM11 3.6937C10.9999 2.8653 11.6714 2.1937 12.4999 2.1937C12.6611 2.1937 12.8213 2.2197 12.9743 2.2707L18.4702 4.1026C19.2869 4.3749 19.8377 5.1391 19.8377 6C19.8377 6.8609 19.2869 7.6251 18.4702 7.8974L12.9743 9.7293C12.8213 9.7803 12.6611 9.8063 12.4999 9.8063C11.6714 9.8063 10.9999 9.1347 11 8.3063Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3 21C2.4477 21 2 20.5523 2 20C2 19.7795 2.0729 19.5651 2.2074 19.3903C5.4716 15.1301 8.7358 13 12 13C15.2642 13 18.5284 15.1301 21.7926 19.3903C21.9271 19.5651 22 19.7795 22 20C22 20.5523 21.5523 21 21 21ZM12 3L12 13M12 3.6937C12 3.4176 12.2239 3.1937 12.5 3.1937C12.5537 3.1937 12.6071 3.2024 12.6581 3.2194L18.154 5.0513C18.5623 5.1874 18.8377 5.5696 18.8377 6C18.8377 6.4304 18.5623 6.8126 18.154 6.9487L12.6581 8.7806C12.6071 8.7976 12.5537 8.8063 12.5 8.8063C12.2239 8.8063 12 8.5824 12 8.3063Z"/>
    </svg>
  )
}
