import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleSlash2({ size = 24, ...props }: IconProps) {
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
      <path d="M20.8633 7.37012C21.588 8.75467 22 10.3289 22 12C22 17.5228 17.5228 22 12 22C10.3289 22 8.75467 21.588 7.37012 20.8633L20.8633 7.37012ZM12 2C13.6664 2 15.2364 2.4099 16.6182 3.13086L3.13086 16.6182C2.4099 15.2364 2 13.6664 2 12C2 6.4772 6.4772 2 12 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M21 12C21 16.9706 16.9706 21 12 21C7.0294 21 3 16.9706 3 12C3 7.0294 7.0294 3 12 3C16.9706 3 21 7.0294 21 12ZM2 22L22 2" fill="none"/>
    </svg>
  )
}
