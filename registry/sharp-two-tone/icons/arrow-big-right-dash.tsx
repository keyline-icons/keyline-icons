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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13.6172 3.07614C13.9909 2.92136 14.421 3.00694 14.707 3.29294L22.707 11.2929C23.0975 11.6835 23.0975 12.3165 22.707 12.707L14.707 20.707C14.421 20.993 13.9909 21.0786 13.6172 20.9238C13.2436 20.769 13 20.4044 13 20L13 17L6 17C5.44772 17 5.00002 16.5522 5 16L5 7.99997C5 7.44769 5.44772 6.99997 6 6.99997L13 6.99997L13 3.99997C13 3.59556 13.2436 3.23096 13.6172 3.07614Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 12L14 20L14 16L6 16L6 8L14 8L14 4ZM2 7L2 17" fill="none"/>
    </svg>
  )
}
