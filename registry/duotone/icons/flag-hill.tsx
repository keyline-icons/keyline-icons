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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11 12.0585L11 3C11 2.4477 11.4477 2 12 2C12.5523 2 13 2.4477 13 3L13 12.0585C16.3623 12.4523 19.5532 14.8234 22.5864 18.7821C22.8542 19.1302 23 19.559 23 20C23 21.1046 22.1046 22 21 22L3 22C1.8954 22 1 21.1046 1 20C1 19.559 1.1458 19.1302 1.4149 18.7805C4.4469 14.8232 7.6377 12.4523 11 12.0585Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M12.9743 2.2707L18.4702 4.1026C19.2869 4.3749 19.8377 5.1391 19.8377 6C19.8377 6.8609 19.2869 7.6251 18.4702 7.8974L12.9743 9.7293C12.8213 9.7803 12.6611 9.8063 12.4999 9.8063C11.6714 9.8063 10.9999 9.1347 11 8.3063L11 3C11 2.4477 11.4477 2 12 2C12.2145 2 12.4233 2.069 12.5956 2.1968C12.7245 2.205 12.8518 2.2298 12.9743 2.2707Z" fill="currentColor"/>
    </svg>
  )
}
