import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function KeyRoundOff({ size = 24, ...props }: IconProps) {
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
      <path d="M9.0846 9.0846C9.1244 9.3388 9.1783 9.5909 9.2461 9.8397L1.2929 17.7929C1.1054 17.9804 1 18.2348 1 18.5L1 22C1 22.5523 1.4477 23 2 23L5.5 23C5.7652 23 6.0196 22.8946 6.2071 22.7071L7.4142 21.5L9.5 21.5C10.0523 21.5 10.5 21.0523 10.5 20.5L10.5 19L12 19C12.5523 19 13 18.5523 13 18L13 15.9142L14.1603 14.7539C14.4091 14.8217 14.6612 14.8756 14.9154 14.9154ZM18.2779 14.621C21.0256 13.6759 23 11.0685 23 8C23 4.134 19.866 1 16 1C12.9315 1 10.3241 2.9744 9.379 5.7221Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10.25 10.25L2 18.5L2 22L5.5 22L7 20.5L9.5 20.5L9.5 18L12 18L12 15.5L13.75 13.75M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}
