import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M10.0604 2.7072C11.1794 1.7594 12.8204 1.7593 13.9393 2.7072L22.6463 10.0842C23.0675 10.4411 23.1193 11.072 22.7625 11.4933C22.4056 11.9146 21.7747 11.9673 21.3533 11.6105L20.9998 11.3107L20.9998 19.0002C20.9996 20.6568 19.6565 22.0001 17.9998 22.0002L5.9998 22.0002C4.3431 22.0002 3.0001 20.6568 2.9998 19.0002L2.9998 11.3107L2.6463 11.6105C2.225 11.9674 1.5941 11.9146 1.2371 11.4933C0.8802 11.072 0.932 10.4412 1.3534 10.0842ZM13.1651 16.5793L14.2887 17.7029C14.47 17.8863 14.7217 18 15 18C15.5523 18 16 17.5523 16 17C16 16.7217 15.8863 16.47 15.7029 16.2887L14.5793 15.1651C14.8476 14.6699 15 14.1028 15 13.5C15 11.567 13.433 10 11.5 10C9.567 10 8 11.567 8 13.5C8 15.433 9.567 17 11.5 17C12.1028 17 12.6699 16.8476 13.1651 16.5793ZM13 13.5C13 14.3284 12.3284 15 11.5 15C10.6716 15 10 14.3284 10 13.5C10 12.6716 10.6716 12 11.5 12C12.3284 12 13 12.6716 13 13.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
