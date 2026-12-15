import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonWalking({ size = 24, ...props }: IconProps) {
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
      <path d="M8.7935 17.4131L8 19L5.8504 22.4738" fill="none" strokeOpacity="0.4"/>
      <path d="M12 8L10.5 14L13.5 17.5L15.2279 22.6838M5.9494 14.6858L7.5 10L12 8L14.5 12L18.7253 13.2072" fill="none"/>
      <path d="M15 3C15 4.1046 14.1046 5 13 5C11.8954 5 11 4.1046 11 3C11 1.8954 11.8954 1 13 1C14.1046 1 15 1.8954 15 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
