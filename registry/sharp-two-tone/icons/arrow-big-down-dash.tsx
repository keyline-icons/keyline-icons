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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16 5C16.5522 5.00002 17 5.44772 17 6L17 13L20 13C20.4044 13 20.769 13.2436 20.9238 13.6172C21.0786 13.9909 20.993 14.421 20.707 14.707L12.707 22.707C12.3165 23.0975 11.6835 23.0975 11.2929 22.707L3.29294 14.707C3.00694 14.421 2.92136 13.9909 3.07614 13.6172C3.23096 13.2436 3.59556 13 3.99997 13L6.99997 13L6.99997 6C6.99997 5.44772 7.44769 5 7.99997 5L16 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 22L20 14L16 14L16 6L8 6L8 14L4 14ZM7 2L17 2" fill="none"/>
    </svg>
  )
}
