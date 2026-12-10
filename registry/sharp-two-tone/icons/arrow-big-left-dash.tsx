import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigLeftDash({ size = 24, ...props }: IconProps) {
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
      <path d="M9.29289 3.29293C9.57889 3.00696 10.0091 2.92136 10.3827 3.07614C10.7563 3.23097 10.9999 3.59558 10.9999 3.99997L10.9999 6.99997L17.9999 6.99997C18.5522 7.00001 18.9999 7.44771 18.9999 7.99997L18.9999 16C18.9999 16.5522 18.5522 16.9999 17.9999 17L10.9999 17L10.9999 20C10.9999 20.4044 10.7563 20.769 10.3827 20.9238C10.0091 21.0786 9.57889 20.993 9.29289 20.707L1.29289 12.707C0.902369 12.3165 0.902369 11.6835 1.29289 11.2929L9.29289 3.29293Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12L10 20L10 16L18 16L18 8L10 8L10 4ZM22 7L22 17" fill="none"/>
    </svg>
  )
}
