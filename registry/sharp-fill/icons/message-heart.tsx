import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2C17.8736 2 23 6.1011 23 11C23 15.8989 17.8736 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057ZM15.3853 12.9922C16.2217 12.1703 17 11.1134 17 9.7361C17 8.8186 16.599 8.0012 15.9787 7.4233C15.3597 6.8465 14.5162 6.5 13.6 6.5C13.0162 6.5 12.4793 6.6436 12 6.8934C11.5207 6.6436 10.9838 6.5 10.4 6.5C9.4838 6.5 8.6403 6.8465 8.0213 7.4233C7.401 8.0012 7 8.8186 7 9.7361C7 11.1134 7.7783 12.1703 8.6147 12.9922C9.04 13.4101 9.5172 13.8028 9.9832 14.1729C10.4638 14.5545 10.9154 14.8992 11.3612 15.2693C11.5407 15.4184 11.7667 15.5 12 15.5C12.2333 15.5 12.4593 15.4184 12.6388 15.2693C13.0846 14.8992 13.5362 14.5545 14.0168 14.1729C14.4828 13.8028 14.96 13.4101 15.3853 12.9922Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
