import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineDotLeftHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M13 12C13 15.3137 10.3137 18 7 18C3.6863 18 1 15.3137 1 12C1 8.6863 3.6863 6 7 6C10.3137 6 13 8.6863 13 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 12C2 9.2386 4.2386 7 7 7C9.7614 7 12 9.2386 12 12C12 14.7614 9.7614 17 7 17C4.2386 17 2 14.7614 2 12ZM12 12L22 12"/>
    </svg>
  )
}
