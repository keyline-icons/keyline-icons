import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TypeOnPath({ size = 24, ...props }: IconProps) {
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
      <path d="M2.7755 10.1516L2.4551 9.2043C2.1013 8.1579 2.6626 7.0228 3.709 6.669L11.2873 4.106C12.3337 3.7521 13.4687 4.3134 13.8226 5.3598L14.143 6.3071M7.4981 5.3875L11.0248 15.815M2 20C9 16 15 14 22 14"/>
    </svg>
  )
}
