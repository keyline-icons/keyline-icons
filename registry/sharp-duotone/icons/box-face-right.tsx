import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxFaceRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11 23L1.5357 18.038C1.2063 17.8653 1 17.5242 1 17.1523L1 7.4573L11 12.6096ZM2.0137 5.7298L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L21.9863 5.7298L12 10.8751Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M23 7.4573L23 17.1523C23 17.5242 22.7937 17.8653 22.4643 18.038L13 23L13 12.6096Z" fill="currentColor"/>
    </svg>
  )
}
