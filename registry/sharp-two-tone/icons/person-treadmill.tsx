import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonTreadmill({ size = 24, ...props }: IconProps) {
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
      <path d="M2 22L19 22L21.0104 8.1436" fill="none" strokeOpacity="0.4"/>
      <path d="M4.6998 10.8753L7 8L11 8L14 10.5L16.9855 8.7087M11 8L9 12.5L13 14.5L11.2403 18.6061M7.1582 14.8681L5.5 17L2.313 18.0502" fill="none"/>
      <path d="M14 3C14 4.1046 13.1046 5 12 5C10.8954 5 10 4.1046 10 3C10 1.8954 10.8954 1 12 1C13.1046 1 14 1.8954 14 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
