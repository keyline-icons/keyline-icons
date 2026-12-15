import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BookMarked({ size = 24, ...props }: IconProps) {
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
      <path d="M7 1L17 1C19.2091 1 21 2.7909 21 5L21 18C21 18.4327 20.8596 18.8538 20.6 19.2C20.5351 19.2865 20.5 19.3918 20.5 19.5C20.5 19.6082 20.5351 19.7135 20.6 19.8C20.8596 20.1462 21 20.5673 21 21C21 22.1046 20.1046 23 19 23L6 23C4.3431 23 3 21.6569 3 20L3 5C3 2.7909 4.7909 1 7 1ZM6 19C5.4477 19 5 19.4477 5 20C5 20.5523 5.4477 21 6 21L19 21C18.6754 20.5673 18.5 20.0409 18.5 19.5C18.5 19.3321 18.5169 19.1645 18.5505 19L6 19ZM8 5C7.4477 5 7 5.4477 7 6L7 14C7 14.5523 7.4477 15 8 15C8.5523 15 9 14.5523 9 14L9 6C9 5.4477 8.5523 5 8 5ZM16 3L12 3L11 3L11 9.7929C11 10.1905 11.1582 10.5724 11.4393 10.8535L12.9393 12.3535C13.228 12.6422 13.6177 12.7929 14 12.7929C14.3823 12.7929 14.772 12.6422 15.0607 12.3535L16.5607 10.8535C16.8418 10.5724 17 10.1905 17 9.7929L17 3Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
