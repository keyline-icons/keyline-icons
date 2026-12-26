import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxDashed({ size = 24, ...props }: IconProps) {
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
      <path d="M7.9012 3.987L12 2L16.0988 3.987M18.3474 5.077L22 6.8477L22 10.95M22 13.05L22 17.1523L18.3474 18.923M16.0988 20.013L12 22L7.9012 20.013M5.6526 18.923L2 17.1523L2 13.05M2 10.95L2 6.8477L5.6526 5.077" strokeOpacity="0.4"/>
      <path d="M7.0218 9.4351L12 12L16.9782 9.4351M12 12L12 17.6"/>
    </svg>
  )
}
