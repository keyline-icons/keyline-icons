import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PersonWalkingFast({ size = 24, ...props }: IconProps) {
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
      <path d="M12.7935 17.4131L12 19L9.8504 22.4738" fill="none" strokeOpacity="0.4"/>
      <path d="M16 8L14.5 14L17.5 17.5L19.2279 22.6838M9.9494 14.6858L11.5 10L16 8L18.5 12L22.7253 13.2072M1 6L9 6M1 10L6 10" fill="none"/>
      <path d="M19 3C19 4.1046 18.1046 5 17 5C15.8954 5 15 4.1046 15 3C15 1.8954 15.8954 1 17 1C18.1046 1 19 1.8954 19 3Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
