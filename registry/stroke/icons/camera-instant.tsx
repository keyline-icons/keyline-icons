import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraInstant({ size = 24, ...props }: IconProps) {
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
      <path d="M6.5021 2L17.4979 2C19.1548 2 20.4979 3.3431 20.4979 5L20.4979 10.8282C20.4979 10.9419 20.5173 11.0548 20.5552 11.162L21.914 14.9993C22.0766 15.4585 22.0061 15.968 21.725 16.3657C21.4438 16.7635 20.9871 17 20.5 17L3.5 17C3.0129 17 2.5562 16.7635 2.275 16.3657C1.9939 15.968 1.9234 15.4585 2.086 14.9993L3.4448 11.162C3.4827 11.0548 3.5021 10.9419 3.5021 10.8282L3.5021 5C3.5021 3.3431 4.8452 2 6.5021 2ZM15.5622 10.5C15.5622 11.8807 14.443 13 13.0622 13C11.6815 13 10.5622 11.8807 10.5622 10.5C10.5622 9.1193 11.6815 8 13.0622 8C14.443 8 15.5622 9.1193 15.5622 10.5ZM4.5643 17L4.5643 21C4.5643 21.5523 5.0121 22 5.5643 22L18.4357 22C18.9879 22 19.4357 21.5523 19.4357 21L19.4357 17"/>
      <path d="M8.751 6C8.751 6.5523 8.3033 7 7.751 7C7.1987 7 6.751 6.5523 6.751 6C6.751 5.4477 7.1987 5 7.751 5C8.3033 5 8.751 5.4477 8.751 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
