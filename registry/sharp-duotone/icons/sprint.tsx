import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Sprint({ size = 24, ...props }: IconProps) {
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
      <path d="M3.5615 21.1725L7.5 18.4999L8 16L8.1608 15.1961" fill="none" strokeOpacity="0.4"/>
      <path d="M20.6838 12.2721L20 12.5L17 13.5001L16 9.5L10 8.5L7 11.5L6.7071 11.7929M11.7 20.4L12 20L15 16L11 13.5L15.5 9.5L15.5615 9.4453" fill="none"/>
      <path d="M20 4C20 5.1046 19.1046 6 18 6C16.8954 6 16 5.1046 16 4C16 2.8954 16.8954 2 18 2C19.1046 2 20 2.8954 20 4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}
