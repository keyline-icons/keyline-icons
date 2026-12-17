import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseLock({ size = 24, ...props }: IconProps) {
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
      <path d="M10.0604 2.70725C11.1794 1.75935 12.8203 1.75928 13.9393 2.70725L22.6463 10.0842C23.0676 10.4412 23.1194 11.072 22.7625 11.4934C22.4056 11.9147 21.7747 11.9674 21.3533 11.6106L20.9998 11.3108V19.0002C20.9996 20.6569 19.6566 22.0002 17.9998 22.0002H5.99983C4.34311 22.0002 3.00008 20.6569 2.99983 19.0002V11.3108L2.64632 11.6106C2.22495 11.9675 1.59412 11.9147 1.23714 11.4934C0.880186 11.072 0.931985 10.4412 1.35335 10.0842L10.0604 2.70725Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.5 12L14.5 12C15.6046 12 16.5 12.8954 16.5 14L16.5 16C16.5 17.1046 15.6046 18 14.5 18L9.5 18C8.3954 18 7.5 17.1046 7.5 16L7.5 14C7.5 12.8954 8.3954 12 9.5 12Z" fill="currentColor" stroke="none"/>
      <path d="M2 10.8473L10.7072 3.4703C11.4532 2.8383 12.5468 2.8383 13.2928 3.4703L22 10.8473M4 9.1528L4 19C4 20.1046 4.8954 21 6 21L18 21C19.1046 21 20 20.1046 20 19L20 9.1528M9.5 13L14.5 13C15.0523 13 15.5 13.4477 15.5 14L15.5 16C15.5 16.5523 15.0523 17 14.5 17L9.5 17C8.9477 17 8.5 16.5523 8.5 16L8.5 14C8.5 13.4477 8.9477 13 9.5 13ZM10 13L10 11C10 9.8954 10.8954 9 12 9C13.1046 9 14 9.8954 14 11L14 13"/>
    </svg>
  )
}
