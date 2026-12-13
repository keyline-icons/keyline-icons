import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ClockFast({ size = 24, ...props }: IconProps) {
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
      <path d="M6.7008 3.5195C10.891 0.9012 16.3653 1.7356 19.5851 5.4834C22.805 9.2312 22.805 14.7688 19.5851 18.5166C16.3653 22.2644 10.891 23.0988 6.7008 20.4805M2.2 8L7 8M1 12L8 12M2.2 16L7 16M12 5L12 12L18 12"/>
    </svg>
  )
}
