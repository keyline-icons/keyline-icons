import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Crosswalk({ size = 24, ...props }: IconProps) {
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
      <path d="M1.9818 22.8101L6.1622 1.1899M22.0182 22.8101L17.8378 1.1899" strokeOpacity="0.4"/>
      <path d="M7.18 20.9L8.06 12.1M12 21L12 12M16.82 20.9L15.94 12.1M12 1L12 8"/>
    </svg>
  )
}
