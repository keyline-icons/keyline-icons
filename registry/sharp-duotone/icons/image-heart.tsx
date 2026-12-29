import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ImageHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M11 20L2 20L2 2L20 2L20 12M2 17L8 11L11.5652 14.5652" strokeOpacity="0.4"/>
      <path d="M7 5C7.8284 5 8.5 5.6716 8.5 6.5C8.5 7.3284 7.8284 8 7 8C6.1716 8 5.5 7.3284 5.5 6.5C5.5 5.6716 6.1716 5 7 5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z" fill="currentColor" stroke="none"/>
      <path d="M18 22C16.175 20.4846 14 19.1806 14 17.2361C14 16.0011 15.0745 15 16.4 15C17 15 17.537 15.2123 18 15.5833C18.463 15.2123 19 15 19.6 15C20.9255 15 22 16.0011 22 17.2361C22 19.1806 19.825 20.4846 18 22Z"/>
    </svg>
  )
}
