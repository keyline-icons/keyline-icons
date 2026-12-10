import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigDownDash({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15 5C16.1045 5.00003 17 5.89543 17 7L17 12L19 12C19.8088 12 20.538 12.4871 20.8476 13.2344C21.1572 13.9818 20.9859 14.8421 20.414 15.4141L13.414 22.4141C12.633 23.1951 11.3669 23.1951 10.5859 22.4141L3.58589 15.4141C3.01397 14.8421 2.84268 13.9818 3.1523 13.2344C3.46194 12.4871 4.19113 12 4.99995 12L6.99995 12L6.99995 7C6.99995 5.89543 7.89539 5.00003 8.99995 5L15 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8 2L16 2" fill="none"/>
    </svg>
  )
}
