import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraArrowUp({ size = 24, ...props }: IconProps) {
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
      <path d="M1 9C1 6.7909 2.7909 5 5 5L7 5L7.9 3.8C8.2777 3.2964 8.8705 3 9.5 3L14.5 3C15.1295 3 15.7223 3.2964 16.1 3.8L17 5L19 5C21.2091 5 23 6.7909 23 9L23 17C23 19.2091 21.2091 21 19 21L5 21C2.7909 21 1 19.2091 1 17L1 9ZM11 12.4142L11 16C11 16.5523 11.4477 17 12 17C12.5523 17 13 16.5523 13 16L13 12.4142L14.2929 13.7071C14.6834 14.0976 15.3166 14.0976 15.7071 13.7071C16.0976 13.3166 16.0976 12.6834 15.7071 12.2929L12.7068 9.2925C12.611 9.1968 12.5006 9.1246 12.3828 9.0759C12.265 9.027 12.1359 9.0001 12.0011 9C12.0005 9 12 9 11.9995 9C11.7237 9.0001 11.4741 9.1119 11.2929 9.2929L8.2929 12.2929C7.9024 12.6834 7.9024 13.3166 8.2929 13.7071C8.6834 14.0976 9.3166 14.0976 9.7071 13.7071Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
