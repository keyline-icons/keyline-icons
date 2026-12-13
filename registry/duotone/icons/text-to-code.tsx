import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TextToCode({ size = 24, ...props }: IconProps) {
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
      <path d="M12.5 12L8 17L12.5 22" strokeOpacity="0.4"/>
      <path d="M2 4L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 4M5 2L5 9M3.5 9L6.5 9M17.5 12L22 17L17.5 22"/>
    </svg>
  )
}
