import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SneakerFast({ size = 24, ...props }: IconProps) {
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
      <path d="M1 3L9 3M1 7L6 7M9.56 6.68L12.386 9.69M18.562 14.4L15.125 12.12L14.099 11.44C13.969 11.35 13.849 11.25 13.741 11.13L12.386 9.69M18.562 14.4L19.414 14.97C21.022 16.04 21.999 17.92 21.999 19.93C21.999 20.52 21.551 21 20.999 21H6.821L2 20.78L2.268 16.15L2.774 11.31L7.833 12.38L12.386 9.69M15.125 12.12L12.595 14.86M2.268 16.15C3.785 16.33 6.821 17.55 6.821 21M18.562 14.4L16.643 16.47"/>
    </svg>
  )
}
