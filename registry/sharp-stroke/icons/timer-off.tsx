import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TimerOff({ size = 24, ...props }: IconProps) {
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
      <path d="M10.6646 6.0482L11.6638 6.0069C11.7753 6.0023 11.8874 6 12 6C16.4183 6 20 9.5817 20 14C20 14.1126 19.9977 14.2247 19.9931 14.3362L19.9518 15.3354M18.5683 18.5683C17.1229 20.6426 14.72 22 12 22C7.5817 22 4 18.4183 4 14C4 11.28 5.3574 8.8771 7.4317 7.4317M8 2L16 2M12 2L12 6M17.6569 8.3431L19.2929 6.7071M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
