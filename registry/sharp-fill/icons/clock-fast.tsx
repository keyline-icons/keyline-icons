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
      <path d="M1.37 15C1.1873 14.3554 1.062 13.6868 1 13L7.9694 13L7.9694 11L1 11C1.062 10.3132 1.1873 9.6446 1.3701 9L6.9674 9L6.9674 7L2.157 7C3.9815 3.4383 7.6941 1 11.9776 1C18.0651 1 23 5.9249 23 12C23 18.0751 18.0651 23 11.9776 23C7.6941 23 3.9815 20.5617 2.157 17L6.9674 17L6.9674 15L1.37 15ZM12.9796 5L10.9755 5L10.9755 12C10.9755 12.5523 11.4241 13 11.9776 13L17.9898 13L17.9898 11L12.9796 11L12.9796 5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}
