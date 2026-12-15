import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EarOff({ size = 24, ...props }: IconProps) {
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
      <path d="M5 9C5 5.134 8.134 2 12 2C13.2506 2 14.4246 2.3279 15.4406 2.9025M18.2181 5.7819C18.7177 6.7454 19 7.8397 19 9C19 13.4936 15.4839 12.0806 14 19.5C13.5 22 11.821 22 11 22C10.0842 22 9.2643 21.5897 8.714 20.9429" strokeOpacity="0.4"/>
      <path d="M11.838 6.5052C10.5864 6.5852 9.5852 7.5864 9.5052 8.838M22 2L2 22"/>
    </svg>
  )
}
