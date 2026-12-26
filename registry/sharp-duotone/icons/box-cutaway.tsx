import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxCutaway({ size = 24, ...props }: IconProps) {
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
      <path d="M11 23L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 7.618L6 10.118L6 14.5C6 14.8788 6.214 15.225 6.5528 15.3944L11 17.618ZM13 23L22.4362 18.0521C22.781 17.885 23 17.5355 23 17.1523L23 7.618L18 10.118L18 14.5C18 14.8788 17.786 15.225 17.4472 15.3944L13 17.618ZM13 8.618L16 10.118L16 12.882L13 11.382ZM11 8.618L11 11.382L8 12.882L8 10.118Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M1.8522 5.8081L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L22.1478 5.8081L17 8.382L12.4472 6.1056C12.3084 6.0361 12.1552 6 12 6C11.8448 6 11.6916 6.0361 11.5528 6.1056L7 8.382ZM12 13.118L14.7639 14.5L12 15.882L9.2361 14.5Z" fill="currentColor"/>
    </svg>
  )
}
