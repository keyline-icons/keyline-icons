import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineTriangleLeftHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M7.8942 8.2117L11.8942 10.211C12.6301 10.5789 13 11.299 13 12C13 12.701 12.6301 13.4211 11.8942 13.789L3.8942 17.7877C3.2301 18.1196 2.5007 18.0413 1.9484 17.6999C1.3961 17.3585 1 16.7411 1 15.9987L1 8.0013C1 7.2589 1.3961 6.6415 1.9484 6.3001C2.5007 5.9587 3.2301 5.8804 3.8942 6.2123Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 12L22 12"/>
    </svg>
  )
}
