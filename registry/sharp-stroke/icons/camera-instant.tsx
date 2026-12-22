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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.5021 2L20.4979 2L20.4979 11L22 17L2 17L3.5021 11ZM15.5622 10.5C15.5622 11.8807 14.443 13 13.0622 13C11.6815 13 10.5622 11.8807 10.5622 10.5C10.5622 9.1193 11.6815 8 13.0622 8C14.443 8 15.5622 9.1193 15.5622 10.5ZM4.5643 17L4.5643 22L19.4357 22L19.4357 17"/>
      <path d="M8.751 6C8.751 6.5523 8.3033 7 7.751 7C7.1987 7 6.751 6.5523 6.751 6C6.751 5.4477 7.1987 5 7.751 5C8.3033 5 8.751 5.4477 8.751 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}
