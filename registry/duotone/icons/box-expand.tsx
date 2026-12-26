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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M9.4191 4.5809L12 2L14.5809 4.5809M20.9823 13.9947L22 17.5L18.4947 18.5177M5.5053 18.5177L2 17.5L3.0177 13.9947M12 2L12 7.25M22 17.5L16.162 14.2891M2 17.5L7.838 14.2891" strokeOpacity="0.4"/>
      <path d="M3.0177 10.0053L2 6.5L5.5053 5.4823M18.4947 5.4823L22 6.5L20.9823 10.0053M14.5809 19.4191L12 22L9.4191 19.4191M2 6.5L12 12L22 6.5M12 12L12 22"/>
    </svg>
  )
}
