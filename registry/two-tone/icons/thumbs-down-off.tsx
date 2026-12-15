import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ThumbsDownOff({ size = 24, ...props }: IconProps) {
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
      <path d="M16.4246 16.4246L15.3489 20.7276C15.015 22.0631 13.8151 23 12.4384 23L10.7656 23C9.2526 23 7.9764 21.8734 7.7887 20.3721L7.1172 15L4 15C2.3431 15 1 13.6569 1 12C1 11.6403 1.0647 11.2835 1.191 10.9466L3.8516 3.8516L16.4246 16.4246ZM20 1C21.6569 1 23 2.3431 23 4L23 12C23 13.6569 21.6569 15 20 15L19.6569 15C19.3916 15 19.1373 14.8946 18.9497 14.7071L6.9497 2.7071C6.6637 2.4211 6.5782 1.991 6.733 1.6173C6.8878 1.2436 7.2524 1 7.6569 1L20 1Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M15.6 15.6L14.3787 20.4851C14.1561 21.3754 13.3562 22 12.4384 22L10.7656 22C9.7569 22 8.9061 21.2489 8.781 20.2481L8 14L4 14C2.8954 14 2 13.1046 2 12C2 11.7602 2.0431 11.5223 2.1273 11.2978L4.6283 4.6283M2 2L22 22"/>
    </svg>
  )
}
