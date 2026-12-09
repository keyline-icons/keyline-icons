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
      <path d="M3 22C1.8954 22 1 21.1046 1 20C1 19.559 1.1458 19.1302 1.4149 18.7805C4.746 14.4329 8.2687 12 12 12C15.7313 12 19.254 14.4329 22.5864 18.7821C22.8542 19.1302 23 19.559 23 20C23 21.1046 22.1046 22 21 22ZM11 3.6937C10.9999 2.8653 11.6714 2.1937 12.4999 2.1937C12.6611 2.1937 12.8213 2.2197 12.9743 2.2707L18.4702 4.1026C19.2869 4.3749 19.8377 5.1391 19.8377 6C19.8377 6.8609 19.2869 7.6251 18.4702 7.8974L12.9743 9.7293C12.8213 9.7803 12.6611 9.8063 12.4999 9.8063C11.6714 9.8063 10.9999 9.1347 11 8.3063Z" fill="currentColor" stroke="none"/>
      <path d="M12 3L12 13"/>
    </svg>
  )
}
