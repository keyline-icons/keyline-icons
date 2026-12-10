import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigRightDash({ size = 24, ...props }: IconProps) {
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
      <path d="M13.2344 3.1523C13.9818 2.84268 14.8421 3.01397 15.4141 3.58589L22.4141 10.5859C23.1951 11.3669 23.1951 12.633 22.4141 13.414L15.4141 20.414C14.8421 20.9859 13.9818 21.1572 13.2344 20.8476C12.4871 20.538 12 19.8088 12 19L12 17L7 17C5.89543 17 5.00003 16.1045 5 15L5 8.99995C5.00003 7.89539 5.89543 6.99995 7 6.99995L12 6.99995L12 4.99995C12 4.19113 12.4871 3.46194 13.2344 3.1523Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 8L2 16" fill="none"/>
    </svg>
  )
}
