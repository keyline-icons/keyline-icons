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
      <path d="M12 2C17.8553 2 23 5.8327 23 11C23 16.1673 17.8553 20 12 20C11.2351 20 10.4723 19.9337 9.7236 19.8047L5.4385 21.8984C5.1434 22.0425 4.7961 22.0329 4.5098 21.8721C4.2235 21.7112 4.0344 21.4197 4.0039 21.0928L3.6084 16.8252C1.9521 15.2269 1 13.1718 1 11C1 5.8327 6.1447 2 12 2ZM15.3853 12.9922C16.2217 12.1703 17 11.1134 17 9.7361C17 8.8186 16.599 8.0012 15.9787 7.4233C15.3597 6.8465 14.5162 6.5 13.6 6.5C13.0162 6.5 12.4793 6.6436 12 6.8934C11.5207 6.6436 10.9838 6.5 10.4 6.5C9.4838 6.5 8.6403 6.8465 8.0213 7.4233C7.401 8.0012 7 8.8186 7 9.7361C7 11.1134 7.7783 12.1703 8.6147 12.9922C9.04 13.4101 9.5172 13.8028 9.9832 14.1729C10.4638 14.5545 10.9154 14.8992 11.3612 15.2693C11.5407 15.4184 11.7667 15.5 12 15.5C12.2333 15.5 12.4593 15.4184 12.6388 15.2693C13.0846 14.8992 13.5362 14.5545 14.0168 14.1729C14.4828 13.8028 14.96 13.4101 15.3853 12.9922Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
