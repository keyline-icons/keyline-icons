import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigUpDash({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3691 1.22438C11.7619 0.904025 12.3409 0.926618 12.707 1.29273L20.707 9.29273C20.9929 9.57873 21.0785 10.009 20.9238 10.3826C20.7689 10.7561 20.4043 10.9998 19.9999 10.9998L16.9999 10.9998L16.9999 17.9998C16.9998 18.5519 16.5521 18.9998 15.9999 18.9998L7.99995 18.9998C7.44774 18.9998 7.00007 18.5519 6.99995 17.9998L6.99995 10.9998L3.99995 10.9998C3.59561 10.9998 3.23098 10.7561 3.07612 10.3826C2.92135 10.0089 3.007 9.57873 3.29291 9.29273L11.2929 1.29273L11.3691 1.22438Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 2L20 10L16 10L16 18L8 18L8 10L4 10ZM7 22L17 22"/>
    </svg>
  )
}
