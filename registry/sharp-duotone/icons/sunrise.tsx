import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Sunrise({ size = 24, ...props }: IconProps) {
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
      <path d="M6.5 19V18C6.5 14.9624 8.9624 12.5 12 12.5C15.0376 12.5 17.5 14.9624 17.5 18V19Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1 18L4.5 18M19.5 18L23 18M4.2218 10.2218L6.6967 12.6967M19.7782 10.2218L17.3033 12.6967M1 22L23 22" strokeOpacity="0.4"/>
      <path d="M12 10L12 2M8.2071 5.7929L12 2L15.7929 5.7929"/>
    </svg>
  )
}
