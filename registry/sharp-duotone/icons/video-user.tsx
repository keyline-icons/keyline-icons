import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VideoUser({ size = 24, ...props }: IconProps) {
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
      <path d="M11 20L2 20L2 4L22 4L22 8" strokeOpacity="0.4"/>
      <path d="M6.033 7.5C6.36 7.33 6.757 7.35 7.062 7.56L12.376 11.17C12.649 11.36 12.813 11.67 12.813 12C12.813 12.33 12.649 12.64 12.376 12.83L7.062 16.44C6.757 16.65 6.36 16.67 6.033 16.5C5.748 16.35 5.545 16 5.5 15.69L5.5 8.38C5.5 8.01 5.706 7.67 6.033 7.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 9C19.6569 9 21 10.3431 21 12C21 13.6569 19.6569 15 18 15C16.3431 15 15 13.6569 15 12C15 10.3431 16.3431 9 18 9ZM13 21L13 20C13 18.3431 14.3431 17 16 17L20 17C21.6569 17 23 18.3431 23 20L23 21L13 21Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
