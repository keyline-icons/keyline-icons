import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandHeart({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 16.3L6.0071 13.2929C6.1946 13.1054 6.449 13 6.7142 13L9.5 13C10.3284 13 11 13.6716 11 14.5L11.17 14.17L14.17 11.17C14.9511 10.3889 16.2189 10.3889 17 11.17C17.7811 11.9511 17.7811 13.2189 17 14L12.2929 18.7071C12.1054 18.8946 11.851 19 11.5858 19L5 19L3 21L3 16.3ZM16.2002 2C18.85 2.0001 20.9998 4.0599 21 6.5996C21 8.9218 19.5317 10.8002 17.584 12.5781C17.5823 12.0679 17.3883 11.5582 17 11.1699C16.22 10.3899 14.9499 10.3899 14.1699 11.1699L11.1699 14.1699L11 14.5C11 13.67 10.33 13 9.5 13L8.8857 13C6.712 11.099 5 9.1064 5 6.5996C5.0002 4.0599 7.15 2.0001 9.7998 2C10.9998 2 12.07 2.4402 13 3.2002C13.93 2.4402 15.0002 2 16.2002 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M8.9168 13.0295C6.7265 11.1171 5 9.12 5 6.6C5 4.0594 7.149 2 9.8 2C11 2 12.0741 2.4367 13 3.2C13.9259 2.4367 15 2 16.2 2C18.851 2 21 4.0594 21 6.6C21 8.94 19.5113 10.8292 17.5449 12.6183M3 13L3 23M11 15.5L11 13L6.3 13L3 16.3M3 21L5 19L12 19L17 14C17.7811 13.2189 17.7811 11.9511 17 11.17C16.2189 10.3889 14.9511 10.3889 14.17 11.17L11.0498 14.2902"/>
    </svg>
  )
}
