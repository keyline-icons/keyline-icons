import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LineDiamondLeftHorizontal({ size = 24, ...props }: IconProps) {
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
      <path d="M10.4142 15.4142L8.4142 17.4142C7.6332 18.1952 6.3668 18.1952 5.5858 17.4142L1.5858 13.4142C0.8048 12.6332 0.8048 11.3668 1.5858 10.5858L5.5858 6.5858C6.3668 5.8048 7.6332 5.8048 8.4142 6.5858L12.4142 10.5858C13.1952 11.3668 13.1952 12.6332 12.4142 13.4142Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 12L22 12"/>
    </svg>
  )
}
