import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxExpand({ size = 24, ...props }: IconProps) {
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
      <path d="M9.1262 4.8738L12 2L14.8738 4.8738M20.8669 13.5969L22 17.5L18.0969 18.6331M5.9031 18.6331L2 17.5L3.1331 13.5969M12 2L12 7.8M22 17.5L15.6801 14.0241M2 17.5L8.3199 14.0241" strokeOpacity="0.4"/>
      <path d="M3.1331 10.4031L2 6.5L5.9031 5.3669M18.0969 5.3669L22 6.5L20.8669 10.4031M14.8738 19.1262L12 22L9.1262 19.1262M2 6.5L12 12L22 6.5M12 12L12 22"/>
    </svg>
  )
}
