import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleSpeedLines({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 15.3137 20.3137 18 17 18C13.6863 18 11 15.3137 11 12C11 8.6863 13.6863 6 17 6C20.3137 6 23 8.6863 23 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M17 7C19.7614 7 22 9.2386 22 12C22 14.7614 19.7614 17 17 17C14.2386 17 12 14.7614 12 12C12 9.2386 14.2386 7 17 7ZM1 12L9 12M3.5 7L10.0718 7M3.5 17L10.0718 17"/>
    </svg>
  )
}
