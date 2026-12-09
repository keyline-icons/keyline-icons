import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MicX({ size = 24, ...props }: IconProps) {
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
      <path d="M6 5C6 3.3431 7.3431 2 9 2C10.6569 2 12 3.3431 12 5L12 11C12 12.6569 10.6569 14 9 14C7.3431 14 6 12.6569 6 11L6 5ZM16.0009 11.0034C16.0007 11.3369 15.9767 11.6699 15.9291 12C15.4439 15.3923 12.5265 18 9 18C5.134 18 2 14.866 2 11L2 10M9 18L9 22M4 22L14 22M15.7071 1.7071L22.2929 8.2929M22.2929 1.7071L15.7071 8.2929"/>
    </svg>
  )
}
