import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClipboardArrowDown({ size = 24, ...props }: IconProps) {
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
      <path d="M17.8604 3.0928C19.694 3.4972 20.9998 5.1223 21 7L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 7C3.0002 5.1223 4.306 3.4972 6.1396 3.0928C6.5354 1.8466 7.6925 1.0001 9 1L15 1C16.3075 1.0001 17.4646 1.8466 17.8604 3.0928ZM8 4L8 5C8 5.5523 8.4477 6 9 6L15 6C15.5523 6 16 5.5523 16 5L16 4C16 3.4477 15.5523 3 15 3L9 3C8.4477 3 8 3.4477 8 4ZM11 15.5858L9.7071 14.2929C9.5196 14.1054 9.2652 14 9 14C8.4477 14 8 14.4477 8 15C8 15.2652 8.1054 15.5196 8.2929 15.7071L11.2929 18.7071C11.4804 18.8946 11.7348 19 12 19C12.2652 19 12.5196 18.8946 12.7071 18.7071L15.7071 15.7071C15.8946 15.5196 16 15.2652 16 15C16 14.4477 15.5523 14 15 14C14.7348 14 14.4804 14.1054 14.2929 14.2929L13 15.5858L13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
