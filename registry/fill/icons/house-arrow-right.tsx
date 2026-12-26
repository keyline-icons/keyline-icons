import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseArrowRight({ size = 24, ...props }: IconProps) {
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
      <path d="M11.9998 2.9963C12.552 2.9965 12.9998 3.4441 12.9998 3.9963L12.9998 8.0002C12.9999 9.657 14.343 11.0002 15.9998 11.0002L19.9998 11.0002C20.552 11.0003 20.9997 11.4481 20.9998 12.0002L20.9998 20.0002C20.9996 21.6568 19.6565 23.0001 17.9998 23.0002L15.9998 23.0002L15.9998 19.0002C15.9998 16.7911 14.2089 15.0002 11.9998 15.0002C9.7907 15.0002 7.9998 16.7911 7.9998 19.0002L7.9998 23.0002L5.9998 23.0002C4.3431 23.0002 3.0001 21.6569 2.9998 20.0002L2.9998 12.3108L2.6463 12.6106C2.225 12.9674 1.5941 12.9146 1.2371 12.4934C0.8802 12.072 0.932 11.4412 1.3534 11.0842L10.0604 3.7072C10.6197 3.2334 11.3109 2.9963 11.9998 2.9963Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M16 5L22 5M19 2L22 5L19 8"/>
    </svg>
  )
}
