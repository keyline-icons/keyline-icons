import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClockFast({ size = 24, ...props }: IconProps) {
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
      <path d="M1.37 15C1.1873 14.3554 1.062 13.6868 1 13L6.9674 13C7.5208 13 7.9694 12.5523 7.9694 12C7.9694 11.4477 7.5208 11 6.9674 11L1 11C1.062 10.3132 1.1873 9.6446 1.3701 9L5.9653 9C6.5187 9 6.9674 8.5523 6.9674 8C6.9674 7.4477 6.5187 7 5.9653 7L2.157 7C3.9815 3.4383 7.6941 1 11.9776 1C18.0651 1 23 5.9249 23 12C23 18.0751 18.0651 23 11.9776 23C7.6941 23 3.9815 20.5617 2.157 17L5.9653 17C6.5187 17 6.9674 16.5523 6.9674 16C6.9674 15.4477 6.5187 15 5.9653 15L1.37 15ZM12.9796 6C12.9796 5.4477 12.531 5 11.9776 5C11.4241 5 10.9755 5.4477 10.9755 6L10.9755 12C10.9755 12.5523 11.4241 13 11.9776 13L16.9878 13C17.5412 13 17.9898 12.5523 17.9898 12C17.9898 11.4477 17.5412 11 16.9878 11L12.9796 11L12.9796 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
