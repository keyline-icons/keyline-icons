import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MessageSearch({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C17.8553 2 23 5.8327 23 11C23 16.1673 17.8553 20 12 20C11.2351 20 10.4723 19.9337 9.7236 19.8047L5.4385 21.8984C5.1434 22.0425 4.7961 22.0329 4.5098 21.8721C4.2235 21.7112 4.0344 21.4197 4.0039 21.0928L3.6084 16.8252C1.9521 15.2269 1 13.1718 1 11C1 5.8327 6.1447 2 12 2ZM13.1651 13.5793L14.2887 14.7029C14.47 14.8863 14.7217 15 15 15C15.5523 15 16 14.5523 16 14C16 13.7217 15.8863 13.47 15.7029 13.2887L14.5793 12.1651C14.8476 11.6699 15 11.1028 15 10.5C15 8.567 13.433 7 11.5 7C9.567 7 8 8.567 8 10.5C8 12.433 9.567 14 11.5 14C12.1028 14 12.6699 13.8476 13.1651 13.5793ZM13 10.5C13 11.3284 12.3284 12 11.5 12C10.6716 12 10 11.3284 10 10.5C10 9.6716 10.6716 9 11.5 9C12.3284 9 13 9.6716 13 10.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
