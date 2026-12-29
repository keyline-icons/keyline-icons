import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FolderHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M10 20L6 20C4.3431 20 3 18.6569 3 17L3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C19.6403 6.5 20.9731 7.8164 20.9996 9.4504" strokeOpacity="0.4"/>
      <path d="M17 20C15.175 18.4846 13 17.1806 13 15.2361C13 14.0011 14.0745 13 15.4 13C16 13 16.537 13.2123 17 13.5833C17.463 13.2123 18 13 18.6 13C19.9255 13 21 14.0011 21 15.2361C21 17.1806 18.825 18.4846 17 20Z" fill="currentColor" stroke="none"/>
      <path d="M17 20C15.175 18.4846 13 17.1806 13 15.2361C13 14.0011 14.0745 13 15.4 13C16 13 16.537 13.2123 17 13.5833C17.463 13.2123 18 13 18.6 13C19.9255 13 21 14.0011 21 15.2361C21 17.1806 18.825 18.4846 17 20Z"/>
    </svg>
  )
}
