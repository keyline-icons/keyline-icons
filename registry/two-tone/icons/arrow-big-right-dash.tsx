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
      <path d="M21.7071 12.7071L14.7071 19.7071C14.4211 19.9931 13.991 20.0787 13.6173 19.9239C13.2436 19.7691 13 19.4045 13 19L13 17C13 16.4477 12.5523 16 12 16L7 16C6.4477 16 6 15.5523 6 15L6 9C6 8.4477 6.4477 8 7 8L12 8C12.5523 8 13 7.5523 13 7L13 5C13 4.5955 13.2436 4.2309 13.6173 4.0761C13.991 3.9213 14.4211 4.0069 14.7071 4.2929L21.7071 11.2929C22.0976 11.6834 22.0976 12.3166 21.7071 12.7071ZM2 8L2 16" fill="none"/>
    </svg>
  )
}
