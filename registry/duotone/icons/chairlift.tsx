import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Chairlift({ size = 24, ...props }: IconProps) {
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
      <path d="M2 6L22 2" strokeOpacity="0.4"/>
      <path d="M12 4L12 17M4.6 9.9L6.4518 15.6164C6.719 16.4413 7.4873 17 8.3544 17L15.2459 17C16.0637 17 16.7992 17.4979 17.1029 18.2572L18.6 22"/>
      <path d="M13.5 4C13.5 4.8285 12.8285 5.5 12 5.5C11.1715 5.5 10.5 4.8285 10.5 4C10.5 3.1715 11.1715 2.5 12 2.5C12.8285 2.5 13.5 3.1715 13.5 4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
