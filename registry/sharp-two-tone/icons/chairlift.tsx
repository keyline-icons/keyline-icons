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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M1.1833 6.0172L22.8167 1.983" strokeOpacity="0.4"/>
      <path d="M12 4L12 17M4.376 9.208L6.9 17L16.6 17L18.851 22.6286"/>
      <path d="M13.5 4C13.5 4.8285 12.8285 5.5 12 5.5C11.1715 5.5 10.5 4.8285 10.5 4C10.5 3.1715 11.1715 2.5 12 2.5C12.8285 2.5 13.5 3.1715 13.5 4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
